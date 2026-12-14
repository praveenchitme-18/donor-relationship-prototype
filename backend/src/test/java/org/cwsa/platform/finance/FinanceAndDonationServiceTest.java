package org.cwsa.platform.finance;

import org.cwsa.platform.audit.AuditEngagementRepository;
import org.cwsa.platform.audit.AuditReportRepository;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.donor.Donor;
import org.cwsa.platform.donor.DonorNotificationRepository;
import org.cwsa.platform.donor.DonorRepository;
import org.cwsa.platform.donor.EmailLogRepository;
import org.cwsa.platform.field.ActivityEvidenceRepository;
import org.cwsa.platform.field.FieldActivityRepository;
import org.cwsa.platform.project.CampaignRepository;
import org.cwsa.platform.project.Project;
import org.cwsa.platform.project.ProjectRepository;
import org.cwsa.platform.project.ProjectUpdateRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class FinanceAndDonationServiceTest {

    @Mock private DonationRepository donationRepository;
    @Mock private RestrictedFundRepository fundRepository;
    @Mock private FundTransactionRepository transactionRepository;
    @Mock private DonorRepository donorRepository;
    @Mock private ProjectRepository projectRepository;
    @Mock private CampaignRepository campaignRepository;
    @Mock private ExpenseRepository expenseRepository;
    @Mock private FieldActivityRepository activityRepository;
    @Mock private ActivityEvidenceRepository evidenceRepository;
    @Mock private ProjectUpdateRepository updateRepository;
    @Mock private AuditEngagementRepository engagementRepository;
    @Mock private AuditReportRepository auditReportRepository;
    @Mock private ExpenseApprovalRepository approvalRepository;
    @Mock private ExpensePaymentRepository paymentRepository;
    @Mock private BankReconciliationRepository reconciliationRepository;
    @Mock private ExpenseAuditLogRepository auditLogRepository;
    @Mock private DonorNotificationRepository notificationRepository;
    @Mock private EmailLogRepository emailLogRepository;

    private DonationFundService donationService;
    private FinanceExpenseService financeService;

    @BeforeEach
    void setUp() {
        donationService = new DonationFundService(
                donationRepository, fundRepository, transactionRepository, donorRepository,
                projectRepository, campaignRepository, expenseRepository, activityRepository,
                evidenceRepository, updateRepository, engagementRepository, auditReportRepository,
                notificationRepository, emailLogRepository);
        financeService = new FinanceExpenseService(
                expenseRepository, approvalRepository, paymentRepository, reconciliationRepository,
                auditLogRepository, fundRepository, transactionRepository, projectRepository);
    }

    @Test
    void blocksCrossProjectTransferOfRestrictedFunds() {
        ApiException ex = assertThrows(ApiException.class, () ->
                donationService.rejectRestrictedFundTransfer("FUND-TIGER-01", "PROJ-ELEPHANT-02"));
        assertEquals(403, ex.getStatus().value());
    }

    @Test
    void creditsRestrictedFundUsingExactDecimalMath() {
        Donor donor = new Donor();
        donor.setId("DNR-1001");
        donor.setFullName("Vikramaditya Sharma");
        donor.setTotalContribution(new BigDecimal("30000.00"));
        donor.setDonationCount(2);

        Project proj = new Project();
        proj.setId("PROJ-TIGER-01");
        proj.setName("Project Panthera");

        RestrictedFund fund = new RestrictedFund();
        fund.setId("FUND-TIGER-01");
        fund.setProjectId("PROJ-TIGER-01");
        fund.setTotalReceived(new BigDecimal("280000.00"));
        fund.setRemainingBalance(new BigDecimal("160000.00"));
        fund.setLockedToProject(true);

        when(donorRepository.findById("DNR-1001")).thenReturn(Optional.of(donor));
        when(projectRepository.findById("PROJ-TIGER-01")).thenReturn(Optional.of(proj));
        when(restrictedFundRepository_orMock()).thenReturn(Optional.of(fund));
        when(donationRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(fundRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(projectRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(donorRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(transactionRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Donation d = donationService.recordDonation(
                "DNR-1001", "PROJ-TIGER-01", null, new BigDecimal("10000.00"),
                "UPI", "UTR-101", true, "Ranger thermal scopes", false, "One-time", "Admin");

        assertEquals(new BigDecimal("10000.00"), d.getAmount());
        assertEquals(new BigDecimal("290000.00"), fund.getTotalReceived());
        assertEquals(new BigDecimal("170000.00"), fund.getRemainingBalance());
    }

    private Optional<RestrictedFund> restrictedFundRepository_orMock() {
        return fundRepository.findByProjectId("PROJ-TIGER-01");
    }

    @Test
    void enforcesDualApprovalBeforePaymentCanBeRecorded() {
        Expense exp = new Expense();
        exp.setId("EXP-99");
        exp.setProjectId("PROJ-TIGER-01");
        exp.setRestrictedFundId("FUND-TIGER-01");
        exp.setVendorName("Optics Ltd");
        exp.setAmount(new BigDecimal("25000.00"));
        exp.setStatus("PENDING_ADMIN_APPROVAL");

        RestrictedFund fund = new RestrictedFund();
        fund.setId("FUND-TIGER-01");
        fund.setTotalSpent(BigDecimal.ZERO);
        fund.setRemainingBalance(new BigDecimal("100000.00"));

        Project proj = new Project();
        proj.setId("PROJ-TIGER-01");

        when(expenseRepository.findById("EXP-99")).thenReturn(Optional.of(exp));
        when(expenseRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(approvalRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));
        when(auditLogRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        // Admin approves -> ADMIN_APPROVED (not yet FINANCE_APPROVED)
        financeService.adminApproveOrReject("EXP-99", true, "OK", "USR-001");
        assertEquals("ADMIN_APPROVED", exp.getStatus());

        // Attempting payment before Finance approval must fail with 409 CONFLICT
        ApiException blocked = assertThrows(ApiException.class, () ->
                financeService.recordPayment("EXP-99", "UTR-999", "NEFT", LocalDate.now(), "USR-005", "Meenakshi"));
        assertEquals(409, blocked.getStatus().value());

        // Finance approves -> FINANCE_APPROVED -> payment succeeds
        financeService.financeApproveOrReject("EXP-99", true, "Verified GST invoice", "USR-005");
        assertEquals("FINANCE_APPROVED", exp.getStatus());

        when(paymentRepository.findByExpenseId("EXP-99")).thenReturn(Optional.empty());
        when(fundRepository.findById("FUND-TIGER-01")).thenReturn(Optional.of(fund));
        when(projectRepository.findById("PROJ-TIGER-01")).thenReturn(Optional.of(proj));
        when(paymentRepository.save(any())).thenAnswer(inv -> inv.getArgument(0));

        ExpensePayment pay = financeService.recordPayment("EXP-99", "UTR-999", "NEFT", LocalDate.now(), "USR-005", "Meenakshi");
        assertEquals(new BigDecimal("25000.00"), pay.getPaidAmount());
        assertEquals("PAID", exp.getStatus());
        assertEquals(new BigDecimal("75000.00"), fund.getRemainingBalance());
    }
}
