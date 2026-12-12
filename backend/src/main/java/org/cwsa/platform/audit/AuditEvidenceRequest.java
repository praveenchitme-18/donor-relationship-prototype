package org.cwsa.platform.audit;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "audit_evidence_requests")
public class AuditEvidenceRequest {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "engagement_id", nullable = false, length = 64)
    private String engagementId;

    @Column(name = "target_entity_type", nullable = false, length = 80)
    private String targetEntityType;

    @Column(name = "target_entity_id", nullable = false, length = 64)
    private String targetEntityId;

    @Column(name = "request_details", nullable = false, columnDefinition = "TEXT")
    private String requestDetails;

    @Column(nullable = false, length = 40)
    private String status = "OPEN";

    @Column(name = "requested_by_id", nullable = false, length = 64)
    private String requestedById;

    @Column(name = "response_notes", columnDefinition = "TEXT")
    private String responseNotes;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    @Column(name = "responded_at")
    private Instant respondedAt;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getEngagementId() { return engagementId; }
    public void setEngagementId(String engagementId) { this.engagementId = engagementId; }

    public String getTargetEntityType() { return targetEntityType; }
    public void setTargetEntityType(String targetEntityType) { this.targetEntityType = targetEntityType; }

    public String getTargetEntityId() { return targetEntityId; }
    public void setTargetEntityId(String targetEntityId) { this.targetEntityId = targetEntityId; }

    public String getRequestDetails() { return requestDetails; }
    public void setRequestDetails(String requestDetails) { this.requestDetails = requestDetails; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getRequestedById() { return requestedById; }
    public void setRequestedById(String requestedById) { this.requestedById = requestedById; }

    public String getResponseNotes() { return responseNotes; }
    public void setResponseNotes(String responseNotes) { this.responseNotes = responseNotes; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getRespondedAt() { return respondedAt; }
    public void setRespondedAt(Instant respondedAt) { this.respondedAt = respondedAt; }
}
