package org.cwsa.platform.project;

import org.cwsa.platform.audit.AuditEngagementRepository;
import org.cwsa.platform.audit.AuditFindingRepository;
import org.cwsa.platform.audit.AuditReportRepository;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.field.ActivityEvidenceRepository;
import org.cwsa.platform.field.ActivityStatus;
import org.cwsa.platform.field.ActivityVerificationRepository;
import org.cwsa.platform.field.FieldActivity;
import org.cwsa.platform.field.FieldActivityRepository;
import org.cwsa.platform.finance.Expense;
import org.cwsa.platform.finance.ExpenseRepository;
import org.cwsa.platform.finance.RestrictedFund;
import org.cwsa.platform.finance.RestrictedFundRepository;
import org.cwsa.platform.security.CwsaUserDetails;
import org.cwsa.platform.security.Role;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class TransparencyController {

    private final ProjectRepository projectRepository;
    private final ProjectMilestoneRepository milestoneRepository;
    private final ProjectUpdateRepository updateRepository;
    private final RestrictedFundRepository fundRepository;
    private final ExpenseRepository expenseRepository;
    private final FieldActivityRepository activityRepository;
    private final ActivityEvidenceRepository evidenceRepository;
    private final ActivityVerificationRepository verificationRepository;
    private final AuditEngagementRepository engagementRepository;
    private final AuditFindingRepository findingRepository;
    private final AuditReportRepository auditReportRepository;

    public TransparencyController(ProjectRepository projectRepository,
                                  ProjectMilestoneRepository milestoneRepository,
                                  ProjectUpdateRepository updateRepository,
                                  RestrictedFundRepository fundRepository,
                                  ExpenseRepository expenseRepository,
                                  FieldActivityRepository activityRepository,
                                  ActivityEvidenceRepository evidenceRepository,
                                  ActivityVerificationRepository verificationRepository,
                                  AuditEngagementRepository engagementRepository,
                                  AuditFindingRepository findingRepository,
                                  AuditReportRepository auditReportRepository) {
        this.projectRepository = projectRepository;
        this.milestoneRepository = milestoneRepository;
        this.updateRepository = updateRepository;
        this.fundRepository = fundRepository;
        this.expenseRepository = expenseRepository;
        this.activityRepository = activityRepository;
        this.evidenceRepository = evidenceRepository;
        this.verificationRepository = verificationRepository;
        this.engagementRepository = engagementRepository;
        this.findingRepository = findingRepository;
        this.auditReportRepository = auditReportRepository;
    }

    /**
     * Module F: Interactive Conservation Map data endpoint with permission-based coordinate privacy.
     */
    @GetMapping("/map/overview")
    public Map<String, Object> mapOverview(@RequestParam(required = false) String category,
                                           @RequestParam(required = false) String projectStatus,
                                           @RequestParam(required = false) ActivityStatus activityStatus,
                                           @RequestParam(required = false) LocalDate fromDate,
                                           @RequestParam(required = false) LocalDate toDate,
                                           @AuthenticationPrincipal CwsaUserDetails principal) {
        boolean authorizedExact = principal != null && (
                principal.getRole() == Role.ADMIN
                        || principal.getRole() == Role.SUPERVISOR
                        || principal.getRole() == Role.FIELD_OFFICER
                        || principal.getRole() == Role.EXTERNAL_AUDITOR
        );

        List<Map<String, Object>> projectPins = projectRepository.findAll().stream()
                .filter(p -> category == null || p.getCategory().equalsIgnoreCase(category))
                .filter(p -> projectStatus == null || p.getProjectStatus().equalsIgnoreCase(projectStatus))
                .map(p -> {
                    Map<String, Object> pin = new LinkedHashMap<>();
                    pin.put("projectId", p.getId());
                    pin.put("name", p.getName());
                    pin.put("category", p.getCategory());
                    pin.put("coordinator", p.getCoordinatorName());
                    pin.put("status", p.getProjectStatus());
                    pin.put("fundingReceived", p.getFundingReceived());
                    pin.put("approvedBudget", p.getApprovedBudget());
                    boolean useExact = authorizedExact || !p.isSensitiveLocation();
                    pin.put("latitude", useExact && p.getExactLatitude() != null ? p.getExactLatitude() : p.getPublicLatitude());
                    pin.put("longitude", useExact && p.getExactLongitude() != null ? p.getExactLongitude() : p.getPublicLongitude());
                    pin.put("coordinatePrecision", useExact ? "EXACT" : "GENERALIZED_PUBLIC");
                    pin.put("latestUpdates", updateRepository.findByProjectIdOrderByPublishedDateDesc(p.getId()));
                    return pin;
                })
                .toList();

        List<Map<String, Object>> activityPins = activityRepository.findAll().stream()
                .filter(a -> activityStatus == null ? (authorizedExact || a.getStatus() == ActivityStatus.VERIFIED) : a.getStatus() == activityStatus)
                .filter(a -> fromDate == null || !a.getPlannedDate().isBefore(fromDate))
                .filter(a -> toDate == null || !a.getPlannedDate().isAfter(toDate))
                .map(a -> {
                    Map<String, Object> pin = new LinkedHashMap<>();
                    pin.put("activityId", a.getId());
                    pin.put("projectId", a.getProjectId());
                    pin.put("title", a.getTitle());
                    pin.put("status", a.getStatus());
                    pin.put("verificationStatus", a.getVerificationStatus());
                    pin.put("plannedDate", a.getPlannedDate());
                    if (authorizedExact || !a.isSensitiveLocation()) {
                        pin.put("latitude", a.getActualLatitude() != null ? a.getActualLatitude() : a.getPlannedLatitude());
                        pin.put("longitude", a.getActualLongitude() != null ? a.getActualLongitude() : a.getPlannedLongitude());
                        pin.put("coordinatePrecision", "EXACT");
                    } else {
                        pin.put("latitude", null);
                        pin.put("longitude", null);
                        pin.put("coordinatePrecision", "REDACTED_SENSITIVE_WILDLIFE_SITE");
                    }
                    return pin;
                })
                .toList();

        return Map.of(
                "asOfTimestamp", Instant.now().toString(),
                "coordinatePolicy", authorizedExact ? "AUTHORIZED_STAFF_EXACT" : "PUBLIC_PRIVACY_PROTECTED",
                "projects", projectPins,
                "activities", activityPins
        );
    }

    /**
     * Module J: Public Transparency Portal (zero donor PII, zero confidential vendor/invoice details, zero sensitive coordinates).
     */
    @GetMapping("/public/transparency")
    public Map<String, Object> publicTransparency() {
        List<Project> projects = projectRepository.findAll();
        BigDecimal totalBudget = projects.stream().map(Project::getApprovedBudget).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalReceived = projects.stream().map(Project::getFundingReceived).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalSpent = projects.stream().map(Project::getAmountSpent).reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal totalBalance = projects.stream().map(Project::getRemainingFunds).reduce(BigDecimal.ZERO, BigDecimal::add);

        long completedMilestones = milestoneRepository.findAll().stream()
                .filter(m -> "COMPLETED".equalsIgnoreCase(m.getStatus()) || "VERIFIED".equalsIgnoreCase(m.getStatus()))
                .count();
        long verifiedActivities = activityRepository.findAll().stream()
                .filter(a -> a.getStatus() == ActivityStatus.VERIFIED)
                .count();

        List<Map<String, Object>> projectSummaries = projects.stream().map(p -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("projectId", p.getId());
            m.put("name", p.getName());
            m.put("category", p.getCategory());
            m.put("locationRegion", p.getLocationName());
            m.put("approvedBudget", p.getApprovedBudget());
            m.put("fundsReceived", p.getFundingReceived());
            m.put("expensesRecorded", p.getAmountSpent());
            m.put("remainingBalance", p.getRemainingFunds());
            m.put("projectStatus", p.getProjectStatus());
            return m;
        }).toList();

        Map<String, Object> response = new LinkedHashMap<>();
        response.put("asOfTimestamp", Instant.now().toString());
        response.put("activeProjectsCount", projects.stream().filter(p -> "ACTIVE".equalsIgnoreCase(p.getProjectStatus())).count());
        response.put("totalApprovedBudgets", MoneyUtils.scale(totalBudget));
        response.put("totalFundsReceived", MoneyUtils.scale(totalReceived));
        response.put("totalExpensesRecorded", MoneyUtils.scale(totalSpent));
        response.put("totalRemainingBalance", MoneyUtils.scale(totalBalance));
        response.put("completedOrVerifiedMilestones", completedMilestones);
        response.put("verifiedFieldActivities", verifiedActivities);
        response.put("auditSummary", Map.of(
                "activeEngagements", engagementRepository.count(),
                "totalFindingsLogged", findingRepository.count(),
                "submittedAuditReports", auditReportRepository.count()
        ));
        response.put("metricDefinitions", Map.of(
                "fundsReceived", "Sum of payment-verified restricted donations credited to active project funds.",
                "expensesRecorded", "Sum of dual-approved (Administrative + Finance) paid expenses debited from restricted funds.",
                "verifiedFieldActivities", "Field activities inspected and verified by an independent supervisor (never self-approved)."
        ));
        response.put("projects", projectSummaries);
        return response;
    }

    /**
     * Section 6: Project Digital Twin — Planned vs Actual, Financial Utilization, and Outputs vs Outcomes separation.
     */
    @GetMapping("/projects/{projectId}/digital-twin")
    public Map<String, Object> projectDigitalTwin(@PathVariable String projectId,
                                                  @AuthenticationPrincipal CwsaUserDetails principal) {
        Project p = projectRepository.findById(projectId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId));
        RestrictedFund fund = fundRepository.findByProjectId(projectId).orElse(null);

        List<FieldActivity> activities = activityRepository.findByProjectIdOrderByPlannedDateAsc(projectId);
        long completedActivities = activities.stream().filter(a -> a.getStatus() == ActivityStatus.VERIFIED).count();
        long pendingActivities = activities.stream()
                .filter(a -> a.getStatus() != ActivityStatus.VERIFIED && a.getStatus() != ActivityStatus.CANCELLED && a.getStatus() != ActivityStatus.REJECTED)
                .count();

        List<ProjectMilestone> milestones = milestoneRepository.findByProjectIdOrderByPlannedDateAsc(projectId);
        List<ProjectMilestone> outputMilestones = milestones.stream().filter(m -> "OUTPUT".equalsIgnoreCase(m.getMilestoneType())).toList();
        List<ProjectMilestone> outcomeMilestones = milestones.stream().filter(m -> "OUTCOME".equalsIgnoreCase(m.getMilestoneType())).toList();

        List<Expense> paidExpenses = expenseRepository.findByProjectIdAndStatusInOrderByCreatedAtDesc(projectId, List.of("PAID"));

        boolean staffOrAuditor = principal != null && (
                principal.getRole() == Role.ADMIN
                        || principal.getRole() == Role.SUPERVISOR
                        || principal.getRole() == Role.FIELD_OFFICER
                        || principal.getRole() == Role.EXTERNAL_AUDITOR
        );

        Map<String, Object> twin = new LinkedHashMap<>();
        twin.put("asOfTimestamp", Instant.now().toString());
        twin.put("project", Map.of(
                "id", p.getId(),
                "name", p.getName(),
                "category", p.getCategory(),
                "status", p.getProjectStatus(),
                "verificationStatus", p.getVerificationStatus(),
                "startDate", p.getStartDate() == null ? "" : p.getStartDate().toString(),
                "expectedCompletionDate", p.getExpectedCompletionDate() == null ? "" : p.getExpectedCompletionDate().toString()
        ));
        twin.put("financials", Map.of(
                "approvedBudget", p.getApprovedBudget(),
                "fundingReceived", fund != null ? fund.getTotalReceived() : p.getFundingReceived(),
                "actualExpenses", fund != null ? fund.getTotalSpent() : p.getAmountSpent(),
                "remainingBalance", fund != null ? fund.getRemainingBalance() : p.getRemainingFunds(),
                "paidExpenseCount", paidExpenses.size()
        ));
        twin.put("activitiesComparison", Map.of(
                "plannedActivitiesCount", activities.size(),
                "completedVerifiedCount", completedActivities,
                "pendingActivitiesCount", pendingActivities
        ));
        twin.put("milestonesComparison", Map.of(
                "plannedMilestonesCount", milestones.size(),
                "verifiedMilestonesCount", milestones.stream().filter(m -> "VERIFIED".equalsIgnoreCase(m.getStatus())).count(),
                "outputs", outputMilestones,
                "outcomes", outcomeMilestones,
                "ecologicalDisclaimer", "Outputs measure operational deliverables completed; Outcomes measure observed ecological change and are never inferred solely from activity completion."
        ));
        twin.put("evidenceCount", evidenceRepository.findByProjectIdOrderByCreatedAtDesc(projectId).size());
        twin.put("verifiedUpdates", updateRepository.findByProjectIdOrderByPublishedDateDesc(projectId));
        if (staffOrAuditor) {
            twin.put("verificationHistory", activities.stream()
                    .flatMap(a -> verificationRepository.findByActivityIdOrderByVerifiedAtDesc(a.getId()).stream())
                    .toList());
        }
        return twin;
    }
}
