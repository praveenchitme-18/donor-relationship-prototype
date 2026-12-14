package org.cwsa.platform.finance;

import org.cwsa.platform.audit.AuditEngagementRepository;
import org.cwsa.platform.audit.AuditReportRepository;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.donor.Donor;
import org.cwsa.platform.donor.DonorNotification;
import org.cwsa.platform.donor.DonorNotificationRepository;
import org.cwsa.platform.donor.DonorRepository;
import org.cwsa.platform.donor.EmailLog;
import org.cwsa.platform.donor.EmailLogRepository;
import org.cwsa.platform.field.ActivityEvidence;
import org.cwsa.platform.field.ActivityEvidenceRepository;
import org.cwsa.platform.field.ActivityStatus;
import org.cwsa.platform.field.FieldActivity;
import org.cwsa.platform.field.FieldActivityRepository;
import org.cwsa.platform.project.Campaign;
import org.cwsa.platform.project.CampaignRepository;
import org.cwsa.platform.project.Project;
import org.cwsa.platform.project.ProjectRepository;
import org.cwsa.platform.project.ProjectUpdateRepository;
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
public class DonationFundService {

    private final DonationRepository donationRepository;
    private final RestrictedFundRepository restrictedFundRepository;
    private final FundTransactionRepository fundTransactionRepository;
    private final DonorRepository donorRepository;
    private final ProjectRepository projectRepository;
    private final CampaignRepository campaignRepository;
    private final ExpenseRepository expenseRepository;
    private final FieldActivityRepository activityRepository;
    private final ActivityEvidenceRepository evidenceRepository;
    private final ProjectUpdateRepository updateRepository;
    private final AuditEngagementRepository engagementRepository;
    private final AuditReportRepository auditReportRepository;
    private final DonorNotificationRepository notificationRepository;
    private final EmailLogRepository emailLogRepository;

    public DonationFundService(DonationRepository donationRepository,
                               RestrictedFundRepository restrictedFundRepository,
                               FundTransactionRepository fundTransactionRepository,
                               DonorRepository donorRepository,
                               ProjectRepository projectRepository,
                               CampaignRepository campaignRepository,
                               ExpenseRepository expenseRepository,
                               FieldActivityRepository activityRepository,
                               ActivityEvidenceRepository evidenceRepository,
                               ProjectUpdateRepository updateRepository,
                               AuditEngagementRepository engagementRepository,
                               AuditReportRepository auditReportRepository,
                               DonorNotificationRepository notificationRepository,
                               EmailLogRepository emailLogRepository) {
        this.donationRepository = donationRepository;
        this.restrictedFundRepository = restrictedFundRepository;
        this.fundTransactionRepository = fundTransactionRepository;
        this.donorRepository = donorRepository;
        this.projectRepository = projectRepository;
        this.campaignRepository = campaignRepository;
        this.expenseRepository = expenseRepository;
        this.activityRepository = activityRepository;
        this.evidenceRepository = evidenceRepository;
        this.updateRepository = updateRepository;
        this.engagementRepository = engagementRepository;
        this.auditReportRepository = auditReportRepository;
        this.notificationRepository = notificationRepository;
        this.emailLogRepository = emailLogRepository;
    }

    @Transactional
    public Donation recordDonation(String donorId,
                                   String projectId,
                                   String campaignId,
                                   BigDecimal rawAmount,
                                   String paymentMethod,
                                   String paymentReference,
                                   boolean verifiedPayment,
                                   String purpose,
                                   boolean recurring,
                                   String recurrenceFrequency,
                                   String actorName) {
        BigDecimal amount = MoneyUtils.scale(rawAmount);
        if (amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Donation amount must be greater than zero.");
        }

        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found: " + donorId));
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId));
        RestrictedFund fund = restrictedFundRepository.findByProjectId(projectId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Restricted fund not found for project: " + projectId));

        if (!fund.isLockedToProject()) {
            throw new ApiException(HttpStatus.CONFLICT, "Restricted fund is not locked to a valid project.");
        }

        Donation donation = new Donation();
        donation.setId(MoneyUtils.nextId("TXN"));
        donation.setDonorId(donor.getId());
        donation.setProjectId(project.getId());
        donation.setCampaignId(campaignId);
        donation.setRestrictedFundId(fund.getId());
        donation.setAmount(amount);
        donation.setCurrency("INR");
        donation.setDonationDate(LocalDate.now());
        donation.setPaymentMethod(paymentMethod);
        donation.setPaymentReference(paymentReference);
        donation.setPaymentStatus(verifiedPayment ? "VERIFIED" : "PENDING");
        donation.setDonationPurpose(purpose != null && !purpose.isBlank() ? purpose : project.getName());
        donation.setRecurring(recurring);
        donation.setRecurrenceFrequency(recurring ? (recurrenceFrequency != null ? recurrenceFrequency : "Monthly") : "One-time");
        donation.setReceiptNumber(MoneyUtils.nextId("CWSA-80G"));
        donation.setTaxExemptionNumber("CWSA/80G/AAATC1298/2026");
        donationRepository.save(donation);

        if (verifiedPayment) {
            creditRestrictedFundAndProject(donation, fund, project, donor, campaignId, actorName);
        }

        return donation;
    }

    @Transactional
    public Donation verifyPendingDonation(String donationId, String paymentReference, String actorName) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donation not found: " + donationId));
        if ("VERIFIED".equals(donation.getPaymentStatus())) {
            throw new ApiException(HttpStatus.CONFLICT, "Donation is already verified.");
        }
        donation.setPaymentStatus("VERIFIED");
        if (paymentReference != null && !paymentReference.isBlank()) {
            donation.setPaymentReference(paymentReference);
        }
        donationRepository.save(donation);

        RestrictedFund fund = restrictedFundRepository.findById(donation.getRestrictedFundId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Restricted fund not found"));
        Project project = projectRepository.findById(donation.getProjectId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found"));
        Donor donor = donorRepository.findById(donation.getDonorId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found"));

        creditRestrictedFundAndProject(donation, fund, project, donor, donation.getCampaignId(), actorName);
        return donation;
    }

    /**
     * Enforces Module B rule: restricted donations cannot silently move to another project.
     */
    public void rejectRestrictedFundTransfer(String sourceFundId, String targetProjectId) {
        throw new ApiException(HttpStatus.FORBIDDEN,
                "Restricted fund " + sourceFundId + " is strictly locked to its designated project and cannot be transferred to project " + targetProjectId + ".");
    }

    public Map<String, Object> buildImpactJourney(String donationId) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donation not found: " + donationId));
        Donor donor = donorRepository.findById(donation.getDonorId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found"));
        Project project = projectRepository.findById(donation.getProjectId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found"));
        RestrictedFund fund = restrictedFundRepository.findById(donation.getRestrictedFundId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Restricted fund not found"));

        List<Map<String, Object>> approvedExpenses = expenseRepository
                .findByProjectIdAndStatusInOrderByCreatedAtDesc(project.getId(), List.of("FINANCE_APPROVED", "PAID"))
                .stream()
                .map(exp -> {
                    Map<String, Object> safeExpense = new LinkedHashMap<>();
                    safeExpense.put("expenseId", exp.getId());
                    safeExpense.put("category", exp.getCategory());
                    safeExpense.put("description", exp.getDescription());
                    safeExpense.put("amount", exp.getAmount());
                    safeExpense.put("status", exp.getStatus());
                    // Confidential vendor tax IDs and invoice documents are intentionally excluded
                    return safeExpense;
                })
                .toList();

        List<FieldActivity> verifiedActivities = activityRepository.findByProjectIdOrderByPlannedDateAsc(project.getId())
                .stream()
                .filter(a -> a.getStatus() == ActivityStatus.VERIFIED)
                .toList();

        List<Map<String, Object>> activitySummaries = verifiedActivities.stream().map(act -> {
            List<ActivityEvidence> evidenceList = evidenceRepository.findByActivityIdOrderByCreatedAtDesc(act.getId());
            Map<String, Object> row = new LinkedHashMap<>();
            row.put("activityId", act.getId());
            row.put("title", act.getTitle());
            row.put("plannedDate", act.getPlannedDate());
            row.put("status", act.getStatus());
            row.put("verificationStatus", act.getVerificationStatus());
            row.put("reportSummary", act.getReportSummary());
            row.put("evidenceCount", evidenceList.size());
            row.put("evidenceItems", evidenceList.stream().map(ev -> Map.of(
                    "id", ev.getId(),
                    "type", ev.getEvidenceType(),
                    "title", ev.getTitle(),
                    "capturedAt", ev.getCapturedAt() == null ? "" : ev.getCapturedAt().toString()
            )).toList());
            return row;
        }).toList();

        Map<String, Object> journey = new LinkedHashMap<>();
        journey.put("donor", Map.of("donorId", donor.getId(), "fullName", donor.getFullName()));
        journey.put("donation", Map.of(
                "donationId", donation.getId(),
                "amount", donation.getAmount(),
                "currency", donation.getCurrency(),
                "donationDate", donation.getDonationDate(),
                "paymentStatus", donation.getPaymentStatus(),
                "receiptNumber", donation.getReceiptNumber()
        ));
        journey.put("project", Map.of(
                "projectId", project.getId(),
                "name", project.getName(),
                "category", project.getCategory(),
                "approvedBudget", project.getApprovedBudget()
        ));
        journey.put("restrictedFund", Map.of(
                "fundId", fund.getId(),
                "fundName", fund.getFundName(),
                "totalReceived", fund.getTotalReceived(),
                "totalSpent", fund.getTotalSpent(),
                "remainingBalance", fund.getRemainingBalance(),
                "accountingNote", "Project funds are pooled at the project restricted-fund level; utilization and expenses shown reflect project-level verified activity rather than physical rupee-to-invoice attribution."
        ));
        journey.put("approvedExpenses", approvedExpenses);
        journey.put("verifiedActivities", activitySummaries);
        journey.put("verifiedUpdates", updateRepository.findByProjectIdOrderByPublishedDateDesc(project.getId()));
        journey.put("auditSummary", Map.of(
                "engagementsCount", engagementRepository.count(),
                "submittedAuditReports", auditReportRepository.count()
        ));
        return journey;
    }

    public Map<String, Object> buildReceipt(String donationId) {
        Donation donation = donationRepository.findById(donationId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donation not found: " + donationId));
        Donor donor = donorRepository.findById(donation.getDonorId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found"));
        Project project = projectRepository.findById(donation.getProjectId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found"));

        Map<String, Object> receipt = new LinkedHashMap<>();
        receipt.put("organizationName", "Conservation Wildlife Sanctuary Association (CWSA)");
        receipt.put("ngoRegistrationCode", "CWSA-NGO-IND-2012-8849");
        receipt.put("taxExemptionNumber", donation.getTaxExemptionNumber());
        receipt.put("receiptNumber", donation.getReceiptNumber());
        receipt.put("donationId", donation.getId());
        receipt.put("donationDate", donation.getDonationDate());
        receipt.put("paymentStatus", donation.getPaymentStatus());
        receipt.put("paymentMethod", donation.getPaymentMethod());
        receipt.put("paymentReference", donation.getPaymentReference());
        receipt.put("amount", donation.getAmount());
        receipt.put("currency", donation.getCurrency());
        receipt.put("donorId", donor.getId());
        receipt.put("donorName", donor.getFullName());
        receipt.put("donorType", donor.getDonorType());
        receipt.put("designatedProjectId", project.getId());
        receipt.put("designatedProjectName", project.getName());
        receipt.put("restrictedFundId", donation.getRestrictedFundId());
        receipt.put("purpose", donation.getDonationPurpose());
        receipt.put("section80GEligible", "VERIFIED".equalsIgnoreCase(donation.getPaymentStatus()));
        return receipt;
    }

    private void creditRestrictedFundAndProject(Donation donation,
                                                RestrictedFund fund,
                                                Project project,
                                                Donor donor,
                                                String campaignId,
                                                String actorName) {
        BigDecimal amount = donation.getAmount();
        fund.setTotalReceived(MoneyUtils.scale(fund.getTotalReceived().add(amount)));
        fund.setRemainingBalance(MoneyUtils.scale(fund.getRemainingBalance().add(amount)));
        restrictedFundRepository.save(fund);

        project.setFundingReceived(fund.getTotalReceived());
        project.setRemainingFunds(fund.getRemainingBalance());
        projectRepository.save(project);

        if (campaignId != null && !campaignId.isBlank()) {
            Campaign camp = campaignRepository.findById(campaignId).orElse(null);
            if (camp != null) {
                camp.setRaisedAmount(MoneyUtils.scale(camp.getRaisedAmount().add(amount)));
                camp.setDonorCount(camp.getDonorCount() + 1);
                campaignRepository.save(camp);
            }
        }

        donor.setTotalContribution(MoneyUtils.scale(donor.getTotalContribution().add(amount)));
        donor.setDonationCount(donor.getDonationCount() + 1);
        donor.setLastCommunicationDate(donation.getDonationDate());
        if (donor.getTotalContribution().compareTo(new BigDecimal("50000")) >= 0 || donation.isRecurring()) {
            donor.setEngagementStatus("Highly Engaged");
        } else {
            donor.setEngagementStatus("Regular");
        }
        donorRepository.save(donor);

        FundTransaction tx = new FundTransaction();
        tx.setRestrictedFundId(fund.getId());
        tx.setProjectId(project.getId());
        tx.setTransactionType("CREDIT_DONATION");
        tx.setReferenceId(donation.getId());
        tx.setAmount(amount);
        tx.setBalanceAfter(fund.getRemainingBalance());
        tx.setDescription("Verified restricted donation from " + donor.getFullName());
        tx.setCreatedBy(actorName);
        fundTransactionRepository.save(tx);

        DonorNotification notif = new DonorNotification();
        notif.setId(MoneyUtils.nextId("NTF"));
        notif.setDonorId(donor.getId());
        notif.setTitle("80G Receipt Issued (#" + donation.getReceiptNumber() + ")");
        notif.setMessage("Your " + donation.getCurrency() + " " + amount + " donation to " + project.getName()
                + " has been verified and credited to restricted fund " + fund.getId() + ".");
        notif.setNotificationType("RECEIPT");
        notif.setReferenceId(donation.getId());
        notificationRepository.save(notif);

        EmailLog emailLog = new EmailLog();
        emailLog.setId(MoneyUtils.nextId("LOG-EM"));
        emailLog.setRecipientEmail(donor.getEmail());
        emailLog.setRecipientName(donor.getFullName());
        emailLog.setSubject("Your Official 80G Tax Exemption Receipt #" + donation.getReceiptNumber());
        emailLog.setTemplateCode("TAX_RECEIPT_80G");
        emailLog.setSentAt(Instant.now().toString());
        emailLog.setStatus("Queued / Sent");
        emailLog.setOpenRate("Pending");
        emailLogRepository.save(emailLog);
    }
}
