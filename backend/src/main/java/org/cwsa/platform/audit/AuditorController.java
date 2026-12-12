package org.cwsa.platform.audit;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.field.ActivityEvidence;
import org.cwsa.platform.field.ActivityEvidenceRepository;
import org.cwsa.platform.finance.BankReconciliation;
import org.cwsa.platform.finance.BankReconciliationRepository;
import org.cwsa.platform.finance.Donation;
import org.cwsa.platform.finance.DonationRepository;
import org.cwsa.platform.finance.Expense;
import org.cwsa.platform.finance.ExpensePayment;
import org.cwsa.platform.finance.ExpensePaymentRepository;
import org.cwsa.platform.finance.ExpenseRepository;
import org.cwsa.platform.finance.FundTransaction;
import org.cwsa.platform.finance.FundTransactionRepository;
import org.cwsa.platform.finance.RestrictedFund;
import org.cwsa.platform.finance.RestrictedFundRepository;
import org.cwsa.platform.security.CwsaUserDetails;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/auditor")
public class AuditorController {

    private final AuditEngagementRepository engagementRepository;
    private final AuditFindingRepository findingRepository;
    private final AuditEvidenceRequestRepository evidenceRequestRepository;
    private final AuditReportRepository reportRepository;
    private final RestrictedFundRepository fundRepository;
    private final FundTransactionRepository transactionRepository;
    private final DonationRepository donationRepository;
    private final ExpenseRepository expenseRepository;
    private final ExpensePaymentRepository paymentRepository;
    private final BankReconciliationRepository reconciliationRepository;
    private final ActivityEvidenceRepository activityEvidenceRepository;

    public AuditorController(AuditEngagementRepository engagementRepository,
                             AuditFindingRepository findingRepository,
                             AuditEvidenceRequestRepository evidenceRequestRepository,
                             AuditReportRepository reportRepository,
                             RestrictedFundRepository fundRepository,
                             FundTransactionRepository transactionRepository,
                             DonationRepository donationRepository,
                             ExpenseRepository expenseRepository,
                             ExpensePaymentRepository paymentRepository,
                             BankReconciliationRepository reconciliationRepository,
                             ActivityEvidenceRepository activityEvidenceRepository) {
        this.engagementRepository = engagementRepository;
        this.findingRepository = findingRepository;
        this.evidenceRequestRepository = evidenceRequestRepository;
        this.reportRepository = reportRepository;
        this.fundRepository = fundRepository;
        this.transactionRepository = transactionRepository;
        this.donationRepository = donationRepository;
        this.expenseRepository = expenseRepository;
        this.paymentRepository = paymentRepository;
        this.reconciliationRepository = reconciliationRepository;
        this.activityEvidenceRepository = activityEvidenceRepository;
    }

    public record CreateEngagementRequest(
            @NotBlank String title,
            @NotBlank String auditorId,
            @NotBlank String firmName,
            @NotBlank String appointmentReference,
            @NotBlank String scopeDescription,
            @NotNull LocalDate periodStart,
            @NotNull LocalDate periodEnd
    ) {}

    public record CreateFindingRequest(
            @NotBlank String engagementId,
            String projectId,
            String expenseId,
            @NotBlank String severity,
            @NotBlank String title,
            @NotBlank String observation,
            String recommendation
    ) {}

    public record CreateEvidenceRequestDto(
            @NotBlank String engagementId,
            @NotBlank String targetEntityType,
            @NotBlank String targetEntityId,
            @NotBlank String requestDetails
    ) {}

    public record SubmitReportRequest(
            @NotBlank String engagementId,
            @NotBlank String opinionType,
            @NotBlank String summary
    ) {}

    @GetMapping("/ledger-readonly")
    @PreAuthorize("hasRole('EXTERNAL_AUDITOR')")
    public Map<String, Object> readOnlyFinancialRecords() {
        List<RestrictedFund> funds = fundRepository.findAll();
        List<FundTransaction> transactions = transactionRepository.findAll();
        List<Donation> donations = donationRepository.findAll();
        List<Expense> expenses = expenseRepository.findAll();
        List<ExpensePayment> payments = paymentRepository.findAll();
        List<BankReconciliation> reconciliations = reconciliationRepository.findAll();
        List<ActivityEvidence> evidence = activityEvidenceRepository.findAll();

        Map<String, Object> pack = new LinkedHashMap<>();
        pack.put("readOnlyNotice", "External auditors have read-only access to original financial records and cannot mutate transactions.");
        pack.put("restrictedFunds", funds);
        pack.put("fundTransactions", transactions);
        pack.put("donations", donations);
        pack.put("expenses", expenses);
        pack.put("payments", payments);
        pack.put("reconciliations", reconciliations);
        pack.put("activityEvidence", evidence);
        return pack;
    }

    @GetMapping("/engagements")
    @PreAuthorize("hasAnyRole('EXTERNAL_AUDITOR','ADMIN','FINANCE_OFFICER')")
    public List<AuditEngagement> listEngagements() {
        return engagementRepository.findAll();
    }

    @PostMapping("/engagements")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public AuditEngagement createEngagement(@Valid @RequestBody CreateEngagementRequest req) {
        AuditEngagement e = new AuditEngagement();
        e.setId(MoneyUtils.nextId("AUD"));
        e.setTitle(req.title().trim());
        e.setAuditorId(req.auditorId().trim());
        e.setFirmName(req.firmName().trim());
        e.setAppointmentReference(req.appointmentReference().trim());
        e.setScopeDescription(req.scopeDescription().trim());
        e.setPeriodStart(req.periodStart());
        e.setPeriodEnd(req.periodEnd());
        return engagementRepository.save(e);
    }

    @GetMapping("/engagements/{engagementId}/findings")
    @PreAuthorize("hasAnyRole('EXTERNAL_AUDITOR','ADMIN','FINANCE_OFFICER')")
    public List<AuditFinding> listFindings(@PathVariable String engagementId) {
        return findingRepository.findByEngagementIdOrderByCreatedAtDesc(engagementId);
    }

    @PostMapping("/findings")
    @PreAuthorize("hasRole('EXTERNAL_AUDITOR')")
    @Transactional
    public AuditFinding createFinding(@Valid @RequestBody CreateFindingRequest req,
                                      @AuthenticationPrincipal CwsaUserDetails principal) {
        if (!engagementRepository.existsById(req.engagementId())) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Audit engagement not found: " + req.engagementId());
        }
        AuditFinding f = new AuditFinding();
        f.setId(MoneyUtils.nextId("FND"));
        f.setEngagementId(req.engagementId());
        f.setProjectId(req.projectId());
        f.setExpenseId(req.expenseId());
        f.setSeverity(req.severity().trim().toUpperCase());
        f.setTitle(req.title().trim());
        f.setObservation(req.observation().trim());
        f.setRecommendation(req.recommendation());
        f.setCreatedById(principal.getUserId());
        return findingRepository.save(f);
    }

    @PostMapping("/evidence-requests")
    @PreAuthorize("hasRole('EXTERNAL_AUDITOR')")
    @Transactional
    public AuditEvidenceRequest requestEvidence(@Valid @RequestBody CreateEvidenceRequestDto req,
                                                @AuthenticationPrincipal CwsaUserDetails principal) {
        if (!engagementRepository.existsById(req.engagementId())) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Audit engagement not found: " + req.engagementId());
        }
        AuditEvidenceRequest r = new AuditEvidenceRequest();
        r.setId(MoneyUtils.nextId("AER"));
        r.setEngagementId(req.engagementId());
        r.setTargetEntityType(req.targetEntityType().trim());
        r.setTargetEntityId(req.targetEntityId().trim());
        r.setRequestDetails(req.requestDetails().trim());
        r.setRequestedById(principal.getUserId());
        return evidenceRequestRepository.save(r);
    }

    @PatchMapping("/evidence-requests/{requestId}/respond")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','SUPERVISOR')")
    @Transactional
    public AuditEvidenceRequest respondEvidenceRequest(@PathVariable String requestId,
                                                       @RequestBody Map<String, String> body) {
        AuditEvidenceRequest r = evidenceRequestRepository.findById(requestId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Evidence request not found: " + requestId));
        r.setResponseNotes(body.getOrDefault("responseNotes", ""));
        r.setStatus("PROVIDED");
        r.setRespondedAt(Instant.now());
        return evidenceRequestRepository.save(r);
    }

    @PostMapping("/reports")
    @PreAuthorize("hasRole('EXTERNAL_AUDITOR')")
    @Transactional
    public AuditReport submitReport(@Valid @RequestBody SubmitReportRequest req,
                                    @AuthenticationPrincipal CwsaUserDetails principal) {
        AuditEngagement eng = engagementRepository.findById(req.engagementId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Audit engagement not found: " + req.engagementId()));
        AuditReport report = new AuditReport();
        report.setId(MoneyUtils.nextId("AUD-RPT"));
        report.setEngagementId(eng.getId());
        report.setOpinionType(req.opinionType().trim().toUpperCase());
        report.setSummary(req.summary().trim());
        report.setSubmittedById(principal.getUserId());
        return reportRepository.save(report);
    }

    @GetMapping("/engagements/{engagementId}/reports")
    @PreAuthorize("hasAnyRole('EXTERNAL_AUDITOR','ADMIN','FINANCE_OFFICER')")
    public List<AuditReport> listReports(@PathVariable String engagementId) {
        return reportRepository.findByEngagementIdOrderBySubmittedAtDesc(engagementId);
    }
}
