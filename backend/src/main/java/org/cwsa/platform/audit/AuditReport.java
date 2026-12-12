package org.cwsa.platform.audit;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "audit_reports")
public class AuditReport {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "engagement_id", nullable = false, length = 64)
    private String engagementId;

    @Column(name = "opinion_type", nullable = false, length = 40)
    private String opinionType;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String summary;

    @Column(name = "submitted_by_id", nullable = false, length = 64)
    private String submittedById;

    @Column(name = "submitted_at", nullable = false)
    private Instant submittedAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getEngagementId() { return engagementId; }
    public void setEngagementId(String engagementId) { this.engagementId = engagementId; }

    public String getOpinionType() { return opinionType; }
    public void setOpinionType(String opinionType) { this.opinionType = opinionType; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public String getSubmittedById() { return submittedById; }
    public void setSubmittedById(String submittedById) { this.submittedById = submittedById; }

    public Instant getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(Instant submittedAt) { this.submittedAt = submittedAt; }
}
