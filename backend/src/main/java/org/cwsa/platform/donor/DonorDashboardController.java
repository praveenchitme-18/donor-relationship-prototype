package org.cwsa.platform.donor;

import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.finance.Donation;
import org.cwsa.platform.finance.DonationRepository;
import org.cwsa.platform.project.Project;
import org.cwsa.platform.project.ProjectRepository;
import org.cwsa.platform.project.ProjectUpdateRepository;
import org.cwsa.platform.security.CwsaUserDetails;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1")
public class DonorDashboardController {

    private final DonorRepository donorRepository;
    private final DonationRepository donationRepository;
    private final ProjectRepository projectRepository;
    private final ProjectUpdateRepository updateRepository;
    private final DonorNotificationRepository notificationRepository;
    private final DonorEngagementService engagementService;

    public DonorDashboardController(DonorRepository donorRepository,
                                    DonationRepository donationRepository,
                                    ProjectRepository projectRepository,
                                    ProjectUpdateRepository updateRepository,
                                    DonorNotificationRepository notificationRepository,
                                    DonorEngagementService engagementService) {
        this.donorRepository = donorRepository;
        this.donationRepository = donationRepository;
        this.projectRepository = projectRepository;
        this.updateRepository = updateRepository;
        this.notificationRepository = notificationRepository;
        this.engagementService = engagementService;
    }

    @GetMapping("/donors/me/dashboard")
    @PreAuthorize("hasRole('DONOR')")
    public Map<String, Object> myDashboard(@AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findByUserId(principal.getUserId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor profile not found."));
        int score = engagementService.calculateScore(donor);
        List<Donation> donations = donationRepository.findByDonorIdOrderByDonationDateDesc(donor.getId());
        Set<String> backedProjectIds = donations.stream().map(Donation::getProjectId).collect(Collectors.toSet());

        List<Map<String, Object>> backedProjects = projectRepository.findAllById(backedProjectIds).stream()
                .map(p -> toBackedProjectSummary(p))
                .toList();

        List<DonorNotification> notifications = notificationRepository.findByDonorIdOrderByCreatedAtDesc(donor.getId());

        Map<String, Object> dashboard = new LinkedHashMap<>();
        dashboard.put("donorId", donor.getId());
        dashboard.put("fullName", donor.getFullName());
        dashboard.put("donorType", donor.getDonorType());
        dashboard.put("totalContribution", donor.getTotalContribution());
        dashboard.put("donationCount", donor.getDonationCount());
        dashboard.put("engagementScore", score);
        dashboard.put("engagementTier", engagementService.determineTier(score));
        dashboard.put("supportedProjects", backedProjects);
        dashboard.put("recentDonations", donations);
        dashboard.put("notifications", notifications);
        dashboard.put("unreadNotificationsCount", notifications.stream().filter(n -> !n.isRead()).count());
        return dashboard;
    }

    @GetMapping("/donors/me/notifications")
    @PreAuthorize("hasRole('DONOR')")
    public List<DonorNotification> myNotifications(@AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findByUserId(principal.getUserId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor profile not found."));
        return notificationRepository.findByDonorIdOrderByCreatedAtDesc(donor.getId());
    }

    @PatchMapping("/donors/me/notifications/{notificationId}/read")
    @PreAuthorize("hasRole('DONOR')")
    @Transactional
    public DonorNotification markNotificationRead(@PathVariable String notificationId,
                                                  @AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findByUserId(principal.getUserId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor profile not found."));
        DonorNotification notif = notificationRepository.findById(notificationId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Notification not found: " + notificationId));
        if (!notif.getDonorId().equals(donor.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You may only update your own notifications.");
        }
        notif.setRead(true);
        return notificationRepository.save(notif);
    }

    @GetMapping("/donors/segments")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    public Map<String, Object> donorSegments() {
        List<Donor> all = donorRepository.findAll();
        List<Donor> recurring = all.stream()
                .filter(d -> donationRepository.findByDonorIdOrderByDonationDateDesc(d.getId()).stream().anyMatch(Donation::isRecurring))
                .toList();

        Map<String, Object> segments = new LinkedHashMap<>();
        segments.put("tigerChampionsCount", all.stream().filter(Donor::isInterestTiger).count());
        segments.put("elephantProtectorsCount", all.stream().filter(Donor::isInterestElephant).count());
        segments.put("corporatePatronsCount", all.stream().filter(d -> "Corporate".equalsIgnoreCase(d.getDonorType())).count());
        segments.put("recurringGuardiansCount", recurring.size());
        segments.put("atRiskOrLapsedCount", all.stream().filter(d -> d.getEngagementStatus().toLowerCase().contains("risk") || d.getDonationCount() == 0).count());
        segments.put("platinumTierCount", all.stream().filter(d -> engagementService.calculateScore(d) >= 80).count());
        return segments;
    }

    private Map<String, Object> toBackedProjectSummary(Project p) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("projectId", p.getId());
        m.put("name", p.getName());
        m.put("category", p.getCategory());
        m.put("approvedBudget", p.getApprovedBudget());
        m.put("fundingReceived", p.getFundingReceived());
        m.put("amountSpent", p.getAmountSpent());
        m.put("remainingFunds", p.getRemainingFunds());
        m.put("projectStatus", p.getProjectStatus());
        m.put("latestUpdates", updateRepository.findByProjectIdOrderByPublishedDateDesc(p.getId()));
        return m;
    }
}
