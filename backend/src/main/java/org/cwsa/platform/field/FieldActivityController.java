package org.cwsa.platform.field;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.cwsa.platform.security.CwsaUserDetails;
import org.cwsa.platform.security.Role;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/activities")
public class FieldActivityController {

    private final FieldActivityService activityService;
    private final FieldActivityRepository activityRepository;

    public FieldActivityController(FieldActivityService activityService, FieldActivityRepository activityRepository) {
        this.activityService = activityService;
        this.activityRepository = activityRepository;
    }

    public record CreateActivityRequest(
            @NotBlank String projectId,
            @NotBlank String title,
            @NotBlank String description,
            String priority,
            @NotNull LocalDate plannedDate,
            @NotBlank String plannedLocationName,
            BigDecimal plannedLatitude,
            BigDecimal plannedLongitude,
            @NotBlank String assignedOfficerId,
            @NotBlank String expectedDeliverables,
            boolean sensitiveLocation
    ) {}

    public record StatusChangeRequest(@NotNull ActivityStatus status, String comment) {}

    public record SubmitReportRequest(
            @NotBlank String reportSummary,
            Instant visitTimestamp,
            BigDecimal actualLatitude,
            BigDecimal actualLongitude,
            boolean locationCaptureAuthorized,
            boolean locationNoticeAcknowledged
    ) {}

    public record AddEvidenceRequest(
            @NotBlank String evidenceType,
            @NotBlank String title,
            @NotBlank String fileName,
            String fileType,
            String fileSize,
            @NotBlank String storageUrl,
            Instant capturedAt,
            BigDecimal latitude,
            BigDecimal longitude,
            String notes
    ) {}

    public record VerifyActivityRequest(
            @NotNull VerificationStatus decision,
            boolean locationMatchVerified,
            boolean deliverablesVerified,
            @NotBlank String comments
    ) {}

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    public FieldActivity createActivity(@Valid @RequestBody CreateActivityRequest req,
                                        @AuthenticationPrincipal CwsaUserDetails principal) {
        return activityService.createActivity(
                req.projectId(), req.title(), req.description(), req.priority(),
                req.plannedDate(), req.plannedLocationName(), req.plannedLatitude(), req.plannedLongitude(),
                req.assignedOfficerId(), req.expectedDeliverables(), req.sensitiveLocation(),
                principal.getUserId());
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR','FIELD_OFFICER','EXTERNAL_AUDITOR')")
    public List<Map<String, Object>> listActivities(@RequestParam(required = false) String projectId,
                                                    @RequestParam(required = false) ActivityStatus status,
                                                    @RequestParam(required = false) VerificationStatus verificationStatus,
                                                    @AuthenticationPrincipal CwsaUserDetails principal) {
        List<FieldActivity> list = principal.getRole() == Role.FIELD_OFFICER
                ? activityRepository.findByAssignedOfficerIdOrderByPlannedDateAsc(principal.getUserId())
                : activityRepository.findAll();
        return list.stream()
                .filter(a -> projectId == null || projectId.equalsIgnoreCase(a.getProjectId()))
                .filter(a -> status == null || a.getStatus() == status)
                .filter(a -> verificationStatus == null || a.getVerificationStatus() == verificationStatus)
                .map(a -> activityService.sanitizeCoordinates(a, true))
                .toList();
    }

    @GetMapping("/{activityId}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR','FIELD_OFFICER','EXTERNAL_AUDITOR','DONOR')")
    public Map<String, Object> getActivity(@PathVariable String activityId,
                                           @AuthenticationPrincipal CwsaUserDetails principal) {
        boolean staffOrAuditor = principal.getRole() != Role.DONOR && principal.getRole() != Role.PUBLIC;
        return activityService.getActivityDetails(activityId, staffOrAuditor);
    }

    @PatchMapping("/{activityId}/status")
    @PreAuthorize("hasAnyRole('FIELD_OFFICER','SUPERVISOR','ADMIN')")
    public FieldActivity updateStatus(@PathVariable String activityId,
                                      @Valid @RequestBody StatusChangeRequest req,
                                      @AuthenticationPrincipal CwsaUserDetails principal) {
        return activityService.transitionOfficerStatus(
                activityId, req.status(), req.comment(), principal.getUserId(), principal.getRole());
    }

    @PostMapping("/{activityId}/submit")
    @PreAuthorize("hasRole('FIELD_OFFICER')")
    public FieldActivity submitReport(@PathVariable String activityId,
                                      @Valid @RequestBody SubmitReportRequest req,
                                      @AuthenticationPrincipal CwsaUserDetails principal) {
        return activityService.submitFieldReport(
                activityId, req.reportSummary(), req.visitTimestamp(),
                req.actualLatitude(), req.actualLongitude(),
                req.locationCaptureAuthorized(), req.locationNoticeAcknowledged(),
                principal.getUserId());
    }

    @PostMapping("/{activityId}/evidence")
    @PreAuthorize("hasRole('FIELD_OFFICER')")
    public ActivityEvidence uploadEvidence(@PathVariable String activityId,
                                           @Valid @RequestBody AddEvidenceRequest req,
                                           @AuthenticationPrincipal CwsaUserDetails principal) {
        return activityService.addEvidence(
                activityId, req.evidenceType(), req.title(), req.fileName(),
                req.fileType(), req.fileSize(), req.storageUrl(),
                req.capturedAt(), req.latitude(), req.longitude(), req.notes(),
                principal.getUserId());
    }

    @PostMapping("/{activityId}/verify")
    @PreAuthorize("hasAnyRole('SUPERVISOR','ADMIN')")
    public FieldActivity verify(@PathVariable String activityId,
                                @Valid @RequestBody VerifyActivityRequest req,
                                @AuthenticationPrincipal CwsaUserDetails principal) {
        return activityService.verifyActivity(
                activityId, req.decision(), req.locationMatchVerified(),
                req.deliverablesVerified(), req.comments(), principal.getUserId());
    }
}
