package org.cwsa.platform.field;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "activity_verifications")
public class ActivityVerification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "activity_id", nullable = false, length = 64)
    private String activityId;

    @Column(name = "supervisor_id", nullable = false, length = 64)
    private String supervisorId;

    @Column(nullable = false, length = 40)
    private String decision;

    @Column(name = "location_match_verified", nullable = false)
    private boolean locationMatchVerified;

    @Column(name = "deliverables_verified", nullable = false)
    private boolean deliverablesVerified;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String comments;

    @Column(name = "verified_at", nullable = false)
    private Instant verifiedAt = Instant.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getActivityId() { return activityId; }
    public void setActivityId(String activityId) { this.activityId = activityId; }

    public String getSupervisorId() { return supervisorId; }
    public void setSupervisorId(String supervisorId) { this.supervisorId = supervisorId; }

    public String getDecision() { return decision; }
    public void setDecision(String decision) { this.decision = decision; }

    public boolean isLocationMatchVerified() { return locationMatchVerified; }
    public void setLocationMatchVerified(boolean locationMatchVerified) { this.locationMatchVerified = locationMatchVerified; }

    public boolean isDeliverablesVerified() { return deliverablesVerified; }
    public void setDeliverablesVerified(boolean deliverablesVerified) { this.deliverablesVerified = deliverablesVerified; }

    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }

    public Instant getVerifiedAt() { return verifiedAt; }
    public void setVerifiedAt(Instant verifiedAt) { this.verifiedAt = verifiedAt; }
}
