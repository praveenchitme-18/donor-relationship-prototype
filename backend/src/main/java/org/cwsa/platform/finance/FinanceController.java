package org.cwsa.platform.finance;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.cwsa.platform.security.CwsaUserDetails;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/finance")
public class FinanceController {

    private final FinanceExpenseService financeService;
    private final ExpenseRepository expenseRepository;
    private final ExpensePaymentRepository paymentRepository;
    private final BankReconciliationRepository reconciliationRepository;

    public FinanceController(FinanceExpenseService financeService,
                             ExpenseRepository expenseRepository,
                             ExpensePaymentRepository paymentRepository,
                             BankReconciliationRepository reconciliationRepository) {
        this.financeService = financeService;
        this.expenseRepository = expenseRepository;
        this.paymentRepository = paymentRepository;
        this.reconciliationRepository = reconciliationRepository;
    }

    public record CreateExpenseRequest(
            @NotBlank String projectId,
            @NotBlank String category,
            @NotBlank String vendorName,
            String vendorTaxId,
            @NotBlank String invoiceNumber,
            String invoiceFileRef,
            @NotBlank String description,
            @NotNull @DecimalMin("1.00") BigDecimal amount
    ) {}

    public record ApprovalDecisionRequest(boolean approved, String comments) {}

    public record RecordPaymentRequest(
            @NotBlank String paymentReference,
            @NotBlank String paymentMethod,
            LocalDate paidDate
    ) {}

    public record ReconcileRequest(
            @NotBlank String statementRef,
            LocalDate statementDate,
            @NotNull @DecimalMin("0.01") BigDecimal statementAmount,
            String notes
    ) {}

    public record CorrectExpenseRequest(
            @DecimalMin("1.00") BigDecimal newAmount,
            String description,
            @NotBlank String reason
    ) {}

    @GetMapping("/expenses")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public List<Expense> listExpenses() {
        return expenseRepository.findAll();
    }

    @GetMapping("/expenses/{expenseId}")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public Map<String, Object> getExpense(@PathVariable String expenseId) {
        return financeService.getExpenseDetails(expenseId);
    }

    @PostMapping("/expenses")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER')")
    public Expense createExpense(@Valid @RequestBody CreateExpenseRequest req,
                                 @AuthenticationPrincipal CwsaUserDetails principal) {
        return financeService.createExpense(
                req.projectId(), req.category(), req.vendorName(), req.vendorTaxId(),
                req.invoiceNumber(), req.invoiceFileRef(), req.description(), req.amount(),
                principal.getUserId());
    }

    @PostMapping("/expenses/{expenseId}/admin-approval")
    @PreAuthorize("hasRole('ADMIN')")
    public Expense adminApprove(@PathVariable String expenseId,
                                @RequestBody ApprovalDecisionRequest req,
                                @AuthenticationPrincipal CwsaUserDetails principal) {
        return financeService.adminApproveOrReject(expenseId, req.approved(), req.comments(), principal.getUserId());
    }

    @PostMapping("/expenses/{expenseId}/finance-approval")
    @PreAuthorize("hasRole('FINANCE_OFFICER')")
    public Expense financeApprove(@PathVariable String expenseId,
                                  @RequestBody ApprovalDecisionRequest req,
                                  @AuthenticationPrincipal CwsaUserDetails principal) {
        return financeService.financeApproveOrReject(expenseId, req.approved(), req.comments(), principal.getUserId());
    }

    @PostMapping("/expenses/{expenseId}/payment")
    @PreAuthorize("hasRole('FINANCE_OFFICER')")
    public ExpensePayment payExpense(@PathVariable String expenseId,
                                     @Valid @RequestBody RecordPaymentRequest req,
                                     @AuthenticationPrincipal CwsaUserDetails principal) {
        return financeService.recordPayment(
                expenseId, req.paymentReference(), req.paymentMethod(),
                req.paidDate(), principal.getUserId(), principal.getUser().getFullName());
    }

    @GetMapping("/payments")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public List<ExpensePayment> listPayments() {
        return paymentRepository.findAll();
    }

    @PostMapping("/payments/{paymentId}/reconcile")
    @PreAuthorize("hasRole('FINANCE_OFFICER')")
    public BankReconciliation reconcile(@PathVariable String paymentId,
                                        @Valid @RequestBody ReconcileRequest req,
                                        @AuthenticationPrincipal CwsaUserDetails principal) {
        return financeService.reconcilePayment(
                paymentId, req.statementRef(), req.statementDate(),
                req.statementAmount(), req.notes(), principal.getUserId());
    }

    @GetMapping("/reconciliations")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public List<BankReconciliation> listReconciliations() {
        return reconciliationRepository.findAll();
    }

    @PostMapping("/expenses/{expenseId}/correct")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER')")
    public Expense correctExpense(@PathVariable String expenseId,
                                  @Valid @RequestBody CorrectExpenseRequest req,
                                  @AuthenticationPrincipal CwsaUserDetails principal) {
        return financeService.correctExpense(
                expenseId, req.newAmount(), req.description(), req.reason(), principal.getUserId());
    }

    @GetMapping("/reports/summary")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public Map<String, Object> financeSummaryReport() {
        return financeService.buildFinancialSummaryReport();
    }
}
