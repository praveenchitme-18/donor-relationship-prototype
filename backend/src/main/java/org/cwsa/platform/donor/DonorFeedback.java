package org.cwsa.platform.donor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "donor_feedback")
public class DonorFeedback {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "donor_id", length = 64)
    private String donorId;

    @Column(name = "donor_name", length = 200)
    private String donorName;

    @Column(name = "feedback_date", nullable = false)
    private LocalDate feedbackDate = LocalDate.now();

    @Column(name = "communication_satisfaction", nullable = false)
    private int communicationSatisfaction;

    @Column(name = "impact_understanding", nullable = false)
    private int impactUnderstanding;

    @Column(name = "suggested_improvements", columnDefinition = "TEXT")
    private String suggestedImprovements;

    @Column(name = "would_support_another_project", nullable = false)
    private boolean wouldSupportAnotherProject = true;

    @Column(name = "raw_comments", columnDefinition = "TEXT")
    private String rawComments;

    @Column(length = 80)
    private String category;

    @Column(length = 40)
    private String sentiment;

    @Column(name = "staff_resolution_status", length = 80)
    private String staffResolutionStatus;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getDonorId() { return donorId; }
    public void setDonorId(String donorId) { this.donorId = donorId; }

    public String getDonorName() { return donorName; }
    public void setDonorName(String donorName) { this.donorName = donorName; }

    public LocalDate getFeedbackDate() { return feedbackDate; }
    public void setFeedbackDate(LocalDate feedbackDate) { this.feedbackDate = feedbackDate; }

    public int getCommunicationSatisfaction() { return communicationSatisfaction; }
    public void setCommunicationSatisfaction(int communicationSatisfaction) { this.communicationSatisfaction = communicationSatisfaction; }

    public int getImpactUnderstanding() { return impactUnderstanding; }
    public void setImpactUnderstanding(int impactUnderstanding) { this.impactUnderstanding = impactUnderstanding; }

    public String getSuggestedImprovements() { return suggestedImprovements; }
    public void setSuggestedImprovements(String suggestedImprovements) { this.suggestedImprovements = suggestedImprovements; }

    public boolean isWouldSupportAnotherProject() { return wouldSupportAnotherProject; }
    public void setWouldSupportAnotherProject(boolean wouldSupportAnotherProject) { this.wouldSupportAnotherProject = wouldSupportAnotherProject; }

    public String getRawComments() { return rawComments; }
    public void setRawComments(String rawComments) { this.rawComments = rawComments; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getSentiment() { return sentiment; }
    public void setSentiment(String sentiment) { this.sentiment = sentiment; }

    public String getStaffResolutionStatus() { return staffResolutionStatus; }
    public void setStaffResolutionStatus(String staffResolutionStatus) { this.staffResolutionStatus = staffResolutionStatus; }
}
