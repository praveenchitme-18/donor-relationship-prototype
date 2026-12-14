package org.cwsa.platform.finance;

import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.project.Project;
import org.cwsa.platform.project.ProjectRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class FinanceExpenseService {

    private final ExpenseRepository expenseRepository;
    private final ExpenseApprovalRepository approvalRepository;
    private final ExpensePaymentRepository paymentRepository;
    private final BankReconciliationRepository reconciliationRepository;
    private final ExpenseAuditLogRepository auditLogRepository;
    private final RestrictedFundRepository fundRepository;
    private final FundTransactionRepository fundTransactionRepository;
    private final ProjectRepository projectRepository;

    public FinanceExpenseService(ExpenseRepository expenseRepository,
                                 ExpenseApprovalRepository approvalRepository,
                                 ExpensePaymentRepository paymentRepository,
                                 BankReconciliationRepository reconciliationRepository,
                                 ExpenseAuditLogRepository auditLogRepository,
                                 RestrictedFundRepository fundRepository,
                                 FundTransactionRepository fundTransactionRepository,
                                 ProjectRepository projectRepository) {
        this.expenseRepository = expenseRepository;
        this.approvalRepository = approvalRepository;
        this.paymentRepository = paymentRepository;
        this.reconciliationRepository = reconciliationRepository;
        this.auditLogRepository = auditLogRepository;
        this.fundRepository = fundRepository;
        this.fundTransactionRepository = fundTransactionRepository;
        this.projectRepository = projectRepository;
    }

    @Transactional
    public Expense createExpense(String projectId,
                                 String category,
                                 String vendorName,
                                 String vendorTaxId,
                                 String invoiceNumber,
                                 String invoiceFileRef,
                                 String description,
                                 BigDecimal rawAmount,
                                 String actorId) {
        BigDecimal amount = MoneyUtils.scale(rawAmount);
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Expense amount must be greater than zero.");
        }
        RestrictedFund fund = fundRepository.findByProjectId(projectId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Restricted fund not found for project: " + projectId));

        Expense exp = new Expense();
        exp.setId(MoneyUtils.nextId("EXP"));
        exp.setProjectId(projectId);
        exp.setRestrictedFundId(fund.getId());
        exp.setCategory(category.trim());
        exp.setVendorName(vendorName.trim());
        exp.setVendorTaxId(vendorTaxId);
        exp.setInvoiceNumber(invoiceNumber.trim());
        exp.setInvoiceFileRef(invoiceFileRef);
        exp.setDescription(description.trim());
        exp.setAmount(amount);
        exp.setStatus("PENDING_ADMIN_APPROVAL");
        exp.setCreatedById(actorId);
        expenseRepository.save(exp);

        appendAudit(exp.getId(), "CREATED", null, exp.getStatus(), actorId, "Expense submitted for administrative approval");
        return exp;
    }

    @Transactional
    public Expense adminApproveOrReject(String expenseId, boolean approved, String comments, String adminUserId) {
        Expense exp = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Expense not found: " + expenseId));
        if (!"PENDING_ADMIN_APPROVAL".equals(exp.getStatus())) {
            throw new ApiException(HttpStatus.CONFLICT, "Expense is not awaiting administrative approval. Current status: " + exp.getStatus());
        }

        String prev = exp.getStatus();
        String next = approved ? "ADMIN_APPROVED" : "REJECTED";
        exp.setStatus(next);
        exp.setUpdatedAt(Instant.now());
        expenseRepository.save(exp);

        ExpenseApproval approval = new ExpenseApproval();
        approval.setExpenseId(expenseId);
        approval.setApprovalStage("ADMIN_APPROVAL");
        approval.setDecision(approved ? "APPROVED" : "REJECTED");
        approval.setApproverId(adminUserId);
        approval.setComments(comments);
        approvalRepository.save(approval);

        appendAudit(expenseId, approved ? "ADMIN_APPROVED" : "ADMIN_REJECTED", prev, next, adminUserId, comments);
        return exp;
    }

    @Transactional
    public Expense financeApproveOrReject(String expenseId, boolean approved, String comments, String financeUserId) {
        Expense exp = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Expense not found: " + expenseId));
        if (!"ADMIN_APPROVED".equals(exp.getStatus())) {
            throw new ApiException(HttpStatus.CONFLICT, "Administrative approval is required before Finance approval. Current status: " + exp.getStatus());
        }

        String prev = exp.getStatus();
        String next = approved ? "FINANCE_APPROVED" : "REJECTED";
        exp.setStatus(next);
        exp.setUpdatedAt(Instant.now());
        expenseRepository.save(exp);

        ExpenseApproval approval = new ExpenseApproval();
        approval.setExpenseId(expenseId);
        approval.setApprovalStage("FINANCE_APPROVAL");
        approval.setDecision(approved ? "APPROVED" : "REJECTED");
        approval.setApproverId(financeUserId);
        approval.setComments(comments);
        approvalRepository.save(approval);

        appendAudit(expenseId, approved ? "FINANCE_APPROVED" : "FINANCE_REJECTED", prev, next, financeUserId, comments);
        return exp;
    }

    @Transactional
    public ExpensePayment recordPayment(String expenseId,
                                        String paymentReference,
                                        String paymentMethod,
                                        LocalDate paidDate,
                                        String financeUserId,
                                        String actorName) {
        Expense exp = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Expense not found: " + expenseId));
        if (!"FINANCE_APPROVED".equals(exp.getStatus())) {
            throw new ApiException(HttpStatus.CONFLICT,
                    "Dual approval (Administrative + Finance) is required before payment processing. Current status: " + exp.getStatus());
        }
        if (paymentRepository.findByExpenseId(expenseId).isPresent()) {
            throw new ApiException(HttpStatus.CONFLICT, "Payment has already been recorded for this expense.");
        }

        RestrictedFund fund = fundRepository.findById(exp.getRestrictedFundId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Restricted fund not found."));
        if (fund.getRemainingBalance().compareTo(exp.getAmount()) < 0) {
            throw new ApiException(HttpStatus.CONFLICT,
                    "Insufficient restricted fund balance. Available: " + fund.getRemainingBalance() + ", Required: " + exp.getAmount());
        }

        fund.setTotalSpent(MoneyUtils.scale(fund.getTotalSpent().add(exp.getAmount())));
        fund.setRemainingBalance(MoneyUtils.scale(fund.getRemainingBalance().subtract(exp.getAmount())));
        fund.setUpdatedAt(Instant.now());
        fundRepository.save(fund);

        Project project = projectRepository.findById(exp.getProjectId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found"));
        project.setAmountSpent(fund.getTotalSpent());
        project.setRemainingFunds(fund.getRemainingBalance());
        projectRepository.save(project);

        ExpensePayment payment = new ExpensePayment();
        payment.setId(MoneyUtils.nextId("PAY"));
        payment.setExpenseId(expenseId);
        payment.setPaymentReference(paymentReference.trim());
        payment.setPaymentMethod(paymentMethod.trim());
        payment.setPaidAmount(exp.getAmount());
        payment.setPaidDate(paidDate != null ? paidDate : LocalDate.now());
        payment.setProcessedById(financeUserId);
        payment.setReconciled(false);
        paymentRepository.save(payment);

        FundTransaction tx = new FundTransaction();
        tx.setRestrictedFundId(fund.getId());
        tx.setProjectId(project.getId());
        tx.setTransactionType("DEBIT_EXPENSE");
        tx.setReferenceId(exp.getId());
        tx.setAmount(exp.getAmount());
        tx.setBalanceAfter(fund.getRemainingBalance());
        tx.setDescription("Expense payment " + payment.getId() + " (" + exp.getVendorName() + ")");
        tx.setCreatedBy(actorName);
        fundTransactionRepository.save(tx);

        String prev = exp.getStatus();
        exp.setStatus("PAID");
        exp.setUpdatedAt(Instant.now());
        expenseRepository.save(exp);

        appendAudit(expenseId, "PAYMENT_RECORDED", prev, "PAID", financeUserId, "Payment " + payment.getId() + " ref " + paymentReference);
        return payment;
    }

    @Transactional
    public BankReconciliation reconcilePayment(String paymentId,
                                               String statementRef,
                                               LocalDate statementDate,
                                               BigDecimal rawStatementAmount,
                                               String notes,
                                               String financeUserId) {
        ExpensePayment payment = paymentRepository.findById(paymentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Payment not found: " + paymentId));

        BigDecimal stmtAmount = MoneyUtils.scale(rawStatementAmount);
        boolean matched = payment.getPaidAmount().compareTo(stmtAmount) == 0;
        String status = matched ? "MATCHED" : "DISCREPANCY";

        BankReconciliation rec = new BankReconciliation();
        rec.setId(MoneyUtils.nextId("REC"));
        rec.setPaymentId(paymentId);
        rec.setStatementRef(statementRef.trim());
        rec.setStatementDate(statementDate != null ? statementDate : LocalDate.now());
        rec.setStatementAmount(stmtAmount);
        rec.setStatus(status);
        rec.setReconciledById(financeUserId);
        rec.setNotes(notes);
        reconciliationRepository.save(rec);

        payment.setReconciled(matched);
        paymentRepository.save(payment);

        appendAudit(payment.getExpenseId(), "BANK_RECONCILIATION", "PAID", "PAID", financeUserId,
                "Statement " + statementRef + " status=" + status);
        return rec;
    }

    /**
     * Module H: Never silently overwrite financial records; corrections before payment reset approvals
     * to PENDING_ADMIN_APPROVAL and append an immutable audit log entry.
     */
    @Transactional
    public Expense correctExpense(String expenseId,
                                  BigDecimal newAmount,
                                  String correctedDescription,
                                  String reason,
                                  String actorId) {
        Expense exp = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Expense not found: " + expenseId));
        if ("PAID".equals(exp.getStatus())) {
            throw new ApiException(HttpStatus.CONFLICT,
                    "Paid expenses cannot be modified; record an offsetting adjustment entry instead.");
        }
        String prevStatus = exp.getStatus();
        BigDecimal prevAmount = exp.getAmount();
        if (newAmount != null) {
            BigDecimal scaled = MoneyUtils.scale(newAmount);
            if (scaled.compareTo(BigDecimal.ZERO) <= 0) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Corrected amount must be positive.");
            }
            exp.setAmount(scaled);
        }
        if (correctedDescription != null && !correctedDescription.isBlank()) {
            exp.setDescription(correctedDescription.trim());
        }
        exp.setStatus("PENDING_ADMIN_APPROVAL");
        exp.setUpdatedAt(Instant.now());
        expenseRepository.save(exp);

        appendAudit(expenseId, "CORRECTION", prevStatus, "PENDING_ADMIN_APPROVAL", actorId,
                "Reason: " + reason + " (previousAmount=" + prevAmount + ", newAmount=" + exp.getAmount() + ")");
        return exp;
    }

    public Map<String, Object> buildFinancialSummaryReport() {
        List<Expense> all = expenseRepository.findAll();
        BigDecimal totalPaid = all.stream()
                .filter(e -> "PAID".equals(e.getStatus()))
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal pendingApproval = all.stream()
                .filter(e -> "PENDING_ADMIN_APPROVAL".equals(e.getStatus()) || "ADMIN_APPROVED".equals(e.getStatus()))
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal awaitingPayment = all.stream()
                .filter(e -> "FINANCE_APPROVED".equals(e.getStatus()))
                .map(Expense::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        long reconciledPayments = paymentRepository.findAll().stream().filter(ExpensePayment::isReconciled).count();

        Map<String, Object> report = new LinkedHashMap<>();
        report.put("asOfTimestamp", Instant.now().toString());
        report.put("totalExpenseRecords", all.size());
        report.put("totalPaidAmount", MoneyUtils.scale(totalPaid));
        report.put("pendingDualApprovalAmount", MoneyUtils.scale(pendingApproval));
        report.put("approvedAwaitingPaymentAmount", MoneyUtils.scale(awaitingPayment));
        report.put("reconciledPaymentsCount", reconciledPayments);
        report.put("totalPaymentsCount", paymentRepository.count());
        return report;
    }

    public Map<String, Object> getExpenseDetails(String expenseId) {
        Expense exp = expenseRepository.findById(expenseId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Expense not found: " + expenseId));
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("expense", exp);
        result.put("approvals", approvalRepository.findByExpenseIdOrderByDecidedAtAsc(expenseId));
        result.put("payment", paymentRepository.findByExpenseId(expenseId).orElse(null));
        result.put("auditLog", auditLogRepository.findByExpenseIdOrderByCreatedAtAsc(expenseId));
        return result;
    }

    private void appendAudit(String expenseId, String action, String prev, String next, String actorId, String details) {
        ExpenseAuditLog log = new ExpenseAuditLog();
        log.setExpenseId(expenseId);
        log.setAction(action);
        log.setPreviousStatus(prev);
        log.setNewStatus(next);
        log.setActorId(actorId);
        log.setDetails(details);
        auditLogRepository.save(log);
    }
}
