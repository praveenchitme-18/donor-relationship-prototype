package org.cwsa.platform.field;

import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.project.Project;
import org.cwsa.platform.project.ProjectRepository;
import org.cwsa.platform.security.AppUser;
import org.cwsa.platform.security.AppUserRepository;
import org.cwsa.platform.security.Role;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class FieldActivityService {

    private final FieldActivityRepository activityRepository;
    private final ActivityStatusHistoryRepository historyRepository;
    private final ActivityEvidenceRepository evidenceRepository;
    private final ActivityVerificationRepository verificationRepository;
    private final ProjectRepository projectRepository;
    private final AppUserRepository userRepository;

    public FieldActivityService(FieldActivityRepository activityRepository,
                                ActivityStatusHistoryRepository historyRepository,
                                ActivityEvidenceRepository evidenceRepository,
                                ActivityVerificationRepository verificationRepository,
                                ProjectRepository projectRepository,
                                AppUserRepository userRepository) {
        this.activityRepository = activityRepository;
        this.historyRepository = historyRepository;
        this.evidenceRepository = evidenceRepository;
        this.verificationRepository = verificationRepository;
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public FieldActivity createActivity(String projectId,
                                        String title,
                                        String description,
                                        String priority,
                                        LocalDate plannedDate,
                                        String plannedLocationName,
                                        BigDecimal plannedLatitude,
                                        BigDecimal plannedLongitude,
                                        String assignedOfficerId,
                                        String expectedDeliverables,
                                        boolean sensitiveLocation,
                                        String creatorId) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId));
        AppUser officer = userRepository.findById(assignedOfficerId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Field officer not found: " + assignedOfficerId));
        if (officer.getRole() != Role.FIELD_OFFICER && officer.getRole() != Role.SUPERVISOR && officer.getRole() != Role.ADMIN) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Assigned user must be field staff.");
        }

        FieldActivity act = new FieldActivity();
        act.setId(MoneyUtils.nextId("ACT"));
        act.setProjectId(project.getId());
        act.setTitle(title.trim());
        act.setDescription(description.trim());
        act.setPriority(priority != null ? priority.toUpperCase() : "MEDIUM");
        act.setPlannedDate(plannedDate);
        act.setPlannedLocationName(plannedLocationName.trim());
        act.setPlannedLatitude(plannedLatitude);
        act.setPlannedLongitude(plannedLongitude);
        act.setAssignedOfficerId(officer.getId());
        act.setCreatedById(creatorId);
        act.setExpectedDeliverables(expectedDeliverables.trim());
        act.setSensitiveLocation(sensitiveLocation || project.isSensitiveLocation());
        act.setStatus(ActivityStatus.ASSIGNED);
        act.setVerificationStatus(VerificationStatus.NOT_YET_REVIEWED);
        activityRepository.save(act);

        recordStatusChange(act.getId(), null, ActivityStatus.ASSIGNED, creatorId, "Activity assigned to " + officer.getFullName());
        return act;
    }

    @Transactional
    public FieldActivity transitionOfficerStatus(String activityId,
                                                   ActivityStatus targetStatus,
                                                   String comment,
                                                   String officerId,
                                                   Role actorRole) {
        FieldActivity act = activityRepository.findById(activityId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Field activity not found: " + activityId));

        if (actorRole == Role.FIELD_OFFICER && !act.getAssignedOfficerId().equals(officerId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You can only update activities assigned to you.");
        }

        ActivityStatus current = act.getStatus();
        if (targetStatus == ActivityStatus.CANCELLED) {
            if (actorRole != Role.ADMIN && actorRole != Role.SUPERVISOR) {
                throw new ApiException(HttpStatus.FORBIDDEN, "Only administrators or supervisors can cancel an activity.");
            }
        } else {
            validateOfficerTransition(current, targetStatus);
        }

        act.setStatus(targetStatus);
        act.setUpdatedAt(Instant.now());
        activityRepository.save(act);
        recordStatusChange(activityId, current, targetStatus, officerId, comment);
        return act;
    }

    @Transactional
    public FieldActivity submitFieldReport(String activityId,
                                           String reportSummary,
                                           Instant visitTimestamp,
                                           BigDecimal actualLatitude,
                                           BigDecimal actualLongitude,
                                           boolean locationCaptureAuthorized,
                                           boolean locationNoticeAcknowledged,
                                           String officerId) {
        FieldActivity act = activityRepository.findById(activityId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Field activity not found: " + activityId));
        if (!act.getAssignedOfficerId().equals(officerId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Only the assigned officer may submit the field report.");
        }

        Set<ActivityStatus> submittable = Set.of(
                ActivityStatus.ACCEPTED, ActivityStatus.IN_PROGRESS, ActivityStatus.NEEDS_CORRECTION);
        if (!submittable.contains(act.getStatus())) {
            throw new ApiException(HttpStatus.CONFLICT, "Activity cannot be submitted from status: " + act.getStatus());
        }

        if ((actualLatitude != null || actualLongitude != null) && (!locationCaptureAuthorized || !locationNoticeAcknowledged)) {
            throw new ApiException(HttpStatus.BAD_REQUEST,
                    "Task-scoped GPS capture requires explicit authorization and staff notice acknowledgment.");
        }

        ActivityStatus prev = act.getStatus();
        act.setReportSummary(reportSummary.trim());
        act.setVisitTimestamp(visitTimestamp != null ? visitTimestamp : Instant.now());
        act.setActualLatitude(actualLatitude);
        act.setActualLongitude(actualLongitude);
        act.setLocationCaptureAuthorized(locationCaptureAuthorized);
        act.setLocationNoticeAcknowledged(locationNoticeAcknowledged);
        act.setSubmittedAt(Instant.now());
        act.setStatus(ActivityStatus.SUBMITTED);
        act.setVerificationStatus(VerificationStatus.NOT_YET_REVIEWED);
        act.setUpdatedAt(Instant.now());
        activityRepository.save(act);

        recordStatusChange(activityId, prev, ActivityStatus.SUBMITTED, officerId, "Field report submitted for verification");
        return act;
    }

    @Transactional
    public ActivityEvidence addEvidence(String activityId,
                                        String evidenceType,
                                        String title,
                                        String fileName,
                                        String fileType,
                                        String fileSize,
                                        String storageUrl,
                                        Instant capturedAt,
                                        BigDecimal latitude,
                                        BigDecimal longitude,
                                        String notes,
                                        String officerId) {
        FieldActivity act = activityRepository.findById(activityId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Field activity not found: " + activityId));
        if (!act.getAssignedOfficerId().equals(officerId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Only the assigned officer can upload evidence for this activity.");
        }

        ActivityEvidence ev = new ActivityEvidence();
        ev.setId(MoneyUtils.nextId("EVD"));
        ev.setActivityId(act.getId());
        ev.setOfficerId(officerId);
        ev.setProjectId(act.getProjectId());
        ev.setEvidenceType(evidenceType.trim().toUpperCase());
        ev.setTitle(title.trim());
        ev.setFileName(fileName.trim());
        ev.setFileType(fileType);
        ev.setFileSize(fileSize);
        ev.setStorageUrl(storageUrl.trim());
        ev.setCapturedAt(capturedAt != null ? capturedAt : Instant.now());
        ev.setLatitude(latitude);
        ev.setLongitude(longitude);
        ev.setNotes(notes);
        return evidenceRepository.save(ev);
    }

    /**
     * Module E: Supervisor Verification Workflow.
     * Enforces strict segregation of duties so an officer can never verify their own activity.
     */
    @Transactional
    public FieldActivity verifyActivity(String activityId,
                                        VerificationStatus decision,
                                        boolean locationMatchVerified,
                                        boolean deliverablesVerified,
                                        String comments,
                                        String supervisorId) {
        FieldActivity act = activityRepository.findById(activityId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Field activity not found: " + activityId));

        if (act.getAssignedOfficerId().equals(supervisorId)) {
            throw new ApiException(HttpStatus.FORBIDDEN,
                    "Segregation of duties violation: an officer cannot review or approve their own submitted field activity.");
        }

        if (decision == VerificationStatus.NOT_YET_REVIEWED) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Verification decision must be UNDER_REVIEW, VERIFIED, REJECTED, or NEEDS_CORRECTION.");
        }

        Set<ActivityStatus> reviewable = Set.of(ActivityStatus.SUBMITTED, ActivityStatus.UNDER_REVIEW);
        if (!reviewable.contains(act.getStatus())) {
            throw new ApiException(HttpStatus.CONFLICT, "Activity must be SUBMITTED or UNDER_REVIEW before supervisor verification. Current status: " + act.getStatus());
        }

        ActivityStatus prev = act.getStatus();
        ActivityStatus nextStatus = switch (decision) {
            case UNDER_REVIEW -> ActivityStatus.UNDER_REVIEW;
            case VERIFIED -> ActivityStatus.VERIFIED;
            case REJECTED -> ActivityStatus.REJECTED;
            case NEEDS_CORRECTION -> ActivityStatus.NEEDS_CORRECTION;
            default -> throw new ApiException(HttpStatus.BAD_REQUEST, "Unsupported decision");
        };

        act.setStatus(nextStatus);
        act.setVerificationStatus(decision);
        act.setUpdatedAt(Instant.now());
        activityRepository.save(act);

        ActivityVerification verification = new ActivityVerification();
        verification.setActivityId(activityId);
        verification.setSupervisorId(supervisorId);
        verification.setDecision(decision.name());
        verification.setLocationMatchVerified(locationMatchVerified);
        verification.setDeliverablesVerified(deliverablesVerified);
        verification.setComments(comments.trim());
        verificationRepository.save(verification);

        recordStatusChange(activityId, prev, nextStatus, supervisorId, "Supervisor verification (" + decision + "): " + comments);
        return act;
    }

    public Map<String, Object> getActivityDetails(String activityId, boolean includeExactCoordinates) {
        FieldActivity act = activityRepository.findById(activityId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Field activity not found: " + activityId));
        Map<String, Object> dto = new LinkedHashMap<>();
        dto.put("activity", sanitizeCoordinates(act, includeExactCoordinates));
        dto.put("statusHistory", historyRepository.findByActivityIdOrderByChangedAtAsc(activityId));
        dto.put("evidence", evidenceRepository.findByActivityIdOrderByCreatedAtDesc(activityId));
        dto.put("verifications", verificationRepository.findByActivityIdOrderByVerifiedAtDesc(activityId));
        return dto;
    }

    public Map<String, Object> sanitizeCoordinates(FieldActivity act, boolean includeExactCoordinates) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", act.getId());
        m.put("projectId", act.getProjectId());
        m.put("title", act.getTitle());
        m.put("description", act.getDescription());
        m.put("priority", act.getPriority());
        m.put("plannedDate", act.getPlannedDate());
        m.put("plannedLocationName", act.getPlannedLocationName());
        m.put("assignedOfficerId", act.getAssignedOfficerId());
        m.put("expectedDeliverables", act.getExpectedDeliverables());
        m.put("status", act.getStatus());
        m.put("verificationStatus", act.getVerificationStatus());
        m.put("sensitiveLocation", act.isSensitiveLocation());
        m.put("reportSummary", act.getReportSummary());
        m.put("visitTimestamp", act.getVisitTimestamp());
        m.put("submittedAt", act.getSubmittedAt());
        if (includeExactCoordinates || !act.isSensitiveLocation()) {
            m.put("plannedLatitude", act.getPlannedLatitude());
            m.put("plannedLongitude", act.getPlannedLongitude());
            m.put("actualLatitude", act.getActualLatitude());
            m.put("actualLongitude", act.getActualLongitude());
            m.put("plannedVsActualDistanceMeters", computeDistanceMeters(act));
        } else {
            m.put("coordinateRedactionNotice", "Exact GPS coordinates restricted due to wildlife sensitivity.");
        }
        return m;
    }

    private Double computeDistanceMeters(FieldActivity act) {
        if (act.getPlannedLatitude() == null || act.getPlannedLongitude() == null
                || act.getActualLatitude() == null || act.getActualLongitude() == null) {
            return null;
        }
        double lat1 = Math.toRadians(act.getPlannedLatitude().doubleValue());
        double lon1 = Math.toRadians(act.getPlannedLongitude().doubleValue());
        double lat2 = Math.toRadians(act.getActualLatitude().doubleValue());
        double lon2 = Math.toRadians(act.getActualLongitude().doubleValue());
        double dLat = lat2 - lat1;
        double dLon = lon2 - lon1;
        double a = Math.pow(Math.sin(dLat / 2), 2)
                + Math.cos(lat1) * Math.cos(lat2) * Math.pow(Math.sin(dLon / 2), 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return Math.round(6371000.0 * c * 100.0) / 100.0;
    }

    private void validateOfficerTransition(ActivityStatus current, ActivityStatus target) {
        boolean valid = switch (current) {
            case ASSIGNED -> target == ActivityStatus.ACCEPTED || target == ActivityStatus.IN_PROGRESS;
            case ACCEPTED -> target == ActivityStatus.IN_PROGRESS;
            case IN_PROGRESS -> target == ActivityStatus.SUBMITTED;
            case NEEDS_CORRECTION -> target == ActivityStatus.IN_PROGRESS || target == ActivityStatus.SUBMITTED;
            default -> false;
        };
        if (!valid) {
            throw new ApiException(HttpStatus.CONFLICT, "Invalid status transition from " + current + " to " + target);
        }
    }

    private void recordStatusChange(String activityId, ActivityStatus from, ActivityStatus to, String changedById, String comment) {
        ActivityStatusHistory h = new ActivityStatusHistory();
        h.setActivityId(activityId);
        h.setFromStatus(from != null ? from.name() : null);
        h.setToStatus(to.name());
        h.setChangedById(changedById);
        h.setComment(comment);
        historyRepository.save(h);
    }
}
