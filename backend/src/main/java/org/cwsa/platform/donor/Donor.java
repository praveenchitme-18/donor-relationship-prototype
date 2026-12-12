package org.cwsa.platform.donor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "donors")
public class Donor {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "user_id", length = 64)
    private String userId;

    @Column(name = "full_name", nullable = false, length = 200)
    private String fullName;

    @Column(nullable = false, unique = true, length = 200)
    private String email;

    @Column(length = 50)
    private String mobile;

    @Column(length = 120)
    private String city;

    @Column(length = 120)
    private String state;

    @Column(name = "donor_type", nullable = false, length = 40)
    private String donorType = "Individual";

    @Column(name = "preferred_language", nullable = false, length = 40)
    private String preferredLanguage = "English";

    @Column(name = "preferred_contact_method", nullable = false, length = 40)
    private String preferredContactMethod = "Email";

    @Column(name = "engagement_status", nullable = false, length = 60)
    private String engagementStatus = "New Donor";

    @Column(name = "total_contribution", nullable = false, precision = 15, scale = 2)
    private BigDecimal totalContribution = BigDecimal.ZERO;

    @Column(name = "donation_count", nullable = false)
    private int donationCount = 0;

    @Column(name = "last_communication_date")
    private LocalDate lastCommunicationDate;

    @Column(name = "follow_up_date")
    private LocalDate followUpDate;

    @Column(name = "interest_tiger", nullable = false)
    private boolean interestTiger;

    @Column(name = "interest_elephant", nullable = false)
    private boolean interestElephant;

    @Column(name = "interest_forest", nullable = false)
    private boolean interestForest;

    @Column(name = "interest_research", nullable = false)
    private boolean interestResearch;

    @Column(name = "interest_volunteer", nullable = false)
    private boolean interestVolunteer;

    @Column(name = "receive_project_updates", nullable = false)
    private boolean receiveProjectUpdates = true;

    @Column(name = "consent_marketing", nullable = false)
    private boolean consentMarketing = true;

    @Column(name = "consent_data_sharing", nullable = false)
    private boolean consentDataSharing;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "created_at", nullable = false)
    private LocalDate createdAt = LocalDate.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getMobile() { return mobile; }
    public void setMobile(String mobile) { this.mobile = mobile; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getDonorType() { return donorType; }
    public void setDonorType(String donorType) { this.donorType = donorType; }

    public String getPreferredLanguage() { return preferredLanguage; }
    public void setPreferredLanguage(String preferredLanguage) { this.preferredLanguage = preferredLanguage; }

    public String getPreferredContactMethod() { return preferredContactMethod; }
    public void setPreferredContactMethod(String preferredContactMethod) { this.preferredContactMethod = preferredContactMethod; }

    public String getEngagementStatus() { return engagementStatus; }
    public void setEngagementStatus(String engagementStatus) { this.engagementStatus = engagementStatus; }

    public BigDecimal getTotalContribution() { return totalContribution; }
    public void setTotalContribution(BigDecimal totalContribution) { this.totalContribution = totalContribution; }

    public int getDonationCount() { return donationCount; }
    public void setDonationCount(int donationCount) { this.donationCount = donationCount; }

    public LocalDate getLastCommunicationDate() { return lastCommunicationDate; }
    public void setLastCommunicationDate(LocalDate lastCommunicationDate) { this.lastCommunicationDate = lastCommunicationDate; }

    public LocalDate getFollowUpDate() { return followUpDate; }
    public void setFollowUpDate(LocalDate followUpDate) { this.followUpDate = followUpDate; }

    public boolean isInterestTiger() { return interestTiger; }
    public void setInterestTiger(boolean interestTiger) { this.interestTiger = interestTiger; }

    public boolean isInterestElephant() { return interestElephant; }
    public void setInterestElephant(boolean interestElephant) { this.interestElephant = interestElephant; }

    public boolean isInterestForest() { return interestForest; }
    public void setInterestForest(boolean interestForest) { this.interestForest = interestForest; }

    public boolean isInterestResearch() { return interestResearch; }
    public void setInterestResearch(boolean interestResearch) { this.interestResearch = interestResearch; }

    public boolean isInterestVolunteer() { return interestVolunteer; }
    public void setInterestVolunteer(boolean interestVolunteer) { this.interestVolunteer = interestVolunteer; }

    public boolean isReceiveProjectUpdates() { return receiveProjectUpdates; }
    public void setReceiveProjectUpdates(boolean receiveProjectUpdates) { this.receiveProjectUpdates = receiveProjectUpdates; }

    public boolean isConsentMarketing() { return consentMarketing; }
    public void setConsentMarketing(boolean consentMarketing) { this.consentMarketing = consentMarketing; }

    public boolean isConsentDataSharing() { return consentDataSharing; }
    public void setConsentDataSharing(boolean consentDataSharing) { this.consentDataSharing = consentDataSharing; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public LocalDate getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDate createdAt) { this.createdAt = createdAt; }
}
