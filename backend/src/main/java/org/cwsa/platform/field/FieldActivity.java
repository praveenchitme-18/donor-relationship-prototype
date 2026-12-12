package org.cwsa.platform.field;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "field_activities")
public class FieldActivity {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "project_id", nullable = false, length = 64)
    private String projectId;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, length = 30)
    private String priority = "MEDIUM";

    @Column(name = "planned_date", nullable = false)
    private LocalDate plannedDate;

    @Column(name = "planned_location_name", nullable = false, length = 255)
    private String plannedLocationName;

    @Column(name = "planned_latitude", precision = 10, scale = 7)
    private BigDecimal plannedLatitude;

    @Column(name = "planned_longitude", precision = 10, scale = 7)
    private BigDecimal plannedLongitude;

    @Column(name = "assigned_officer_id", nullable = false, length = 64)
    private String assignedOfficerId;

    @Column(name = "created_by_id", nullable = false, length = 64)
    private String createdById;

    @Column(name = "expected_deliverables", nullable = false, columnDefinition = "TEXT")
    private String expectedDeliverables;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private ActivityStatus status = ActivityStatus.ASSIGNED;

    @Enumerated(EnumType.STRING)
    @Column(name = "verification_status", nullable = false, length = 40)
    private VerificationStatus verificationStatus = VerificationStatus.NOT_YET_REVIEWED;

    @Column(name = "sensitive_location", nullable = false)
    private boolean sensitiveLocation;

    @Column(name = "visit_timestamp")
    private Instant visitTimestamp;

    @Column(name = "actual_latitude", precision = 10, scale = 7)
    private BigDecimal actualLatitude;

    @Column(name = "actual_longitude", precision = 10, scale = 7)
    private BigDecimal actualLongitude;

    @Column(name = "location_capture_authorized", nullable = false)
    private boolean locationCaptureAuthorized;

    @Column(name = "location_notice_acknowledged", nullable = false)
    private boolean locationNoticeAcknowledged;

    @Column(name = "report_summary", columnDefinition = "TEXT")
    private String reportSummary;

    @Column(name = "submitted_at")
    private Instant submittedAt;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getProjectId() { return projectId; }
    public void setProjectId(String projectId) { this.projectId = projectId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public LocalDate getPlannedDate() { return plannedDate; }
    public void setPlannedDate(LocalDate plannedDate) { this.plannedDate = plannedDate; }

    public String getPlannedLocationName() { return plannedLocationName; }
    public void setPlannedLocationName(String plannedLocationName) { this.plannedLocationName = plannedLocationName; }

    public BigDecimal getPlannedLatitude() { return plannedLatitude; }
    public void setPlannedLatitude(BigDecimal plannedLatitude) { this.plannedLatitude = plannedLatitude; }

    public BigDecimal getPlannedLongitude() { return plannedLongitude; }
    public void setPlannedLongitude(BigDecimal plannedLongitude) { this.plannedLongitude = plannedLongitude; }

    public String getAssignedOfficerId() { return assignedOfficerId; }
    public void setAssignedOfficerId(String assignedOfficerId) { this.assignedOfficerId = assignedOfficerId; }

    public String getCreatedById() { return createdById; }
    public void setCreatedById(String createdById) { this.createdById = createdById; }

    public String getExpectedDeliverables() { return expectedDeliverables; }
    public void setExpectedDeliverables(String expectedDeliverables) { this.expectedDeliverables = expectedDeliverables; }

    public ActivityStatus getStatus() { return status; }
    public void setStatus(ActivityStatus status) { this.status = status; }

    public VerificationStatus getVerificationStatus() { return verificationStatus; }
    public void setVerificationStatus(VerificationStatus verificationStatus) { this.verificationStatus = verificationStatus; }

    public boolean isSensitiveLocation() { return sensitiveLocation; }
    public void setSensitiveLocation(boolean sensitiveLocation) { this.sensitiveLocation = sensitiveLocation; }

    public Instant getVisitTimestamp() { return visitTimestamp; }
    public void setVisitTimestamp(Instant visitTimestamp) { this.visitTimestamp = visitTimestamp; }

    public BigDecimal getActualLatitude() { return actualLatitude; }
    public void setActualLatitude(BigDecimal actualLatitude) { this.actualLatitude = actualLatitude; }

    public BigDecimal getActualLongitude() { return actualLongitude; }
    public void setActualLongitude(BigDecimal actualLongitude) { this.actualLongitude = actualLongitude; }

    public boolean isLocationCaptureAuthorized() { return locationCaptureAuthorized; }
    public void setLocationCaptureAuthorized(boolean locationCaptureAuthorized) { this.locationCaptureAuthorized = locationCaptureAuthorized; }

    public boolean isLocationNoticeAcknowledged() { return locationNoticeAcknowledged; }
    public void setLocationNoticeAcknowledged(boolean locationNoticeAcknowledged) { this.locationNoticeAcknowledged = locationNoticeAcknowledged; }

    public String getReportSummary() { return reportSummary; }
    public void setReportSummary(String reportSummary) { this.reportSummary = reportSummary; }

    public Instant getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(Instant submittedAt) { this.submittedAt = submittedAt; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
