package org.cwsa.platform.project;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false, length = 255)
    private String name;

    @Column(length = 255)
    private String species;

    @Column(nullable = false, length = 100)
    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(name = "location_name", nullable = false, length = 255)
    private String locationName;

    @Column(name = "public_latitude", precision = 10, scale = 7)
    private BigDecimal publicLatitude;

    @Column(name = "public_longitude", precision = 10, scale = 7)
    private BigDecimal publicLongitude;

    @Column(name = "exact_latitude", precision = 10, scale = 7)
    private BigDecimal exactLatitude;

    @Column(name = "exact_longitude", precision = 10, scale = 7)
    private BigDecimal exactLongitude;

    @Column(name = "sensitive_location", nullable = false)
    private boolean sensitiveLocation;

    @Column(name = "coordinator_name", length = 200)
    private String coordinatorName;

    @Column(name = "coordinator_user_id", length = 64)
    private String coordinatorUserId;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "expected_completion_date")
    private LocalDate expectedCompletionDate;

    @Column(name = "approved_budget", nullable = false, precision = 15, scale = 2)
    private BigDecimal approvedBudget;

    @Column(name = "funding_received", nullable = false, precision = 15, scale = 2)
    private BigDecimal fundingReceived = BigDecimal.ZERO;

    @Column(name = "amount_spent", nullable = false, precision = 15, scale = 2)
    private BigDecimal amountSpent = BigDecimal.ZERO;

    @Column(name = "remaining_funds", nullable = false, precision = 15, scale = 2)
    private BigDecimal remainingFunds = BigDecimal.ZERO;

    @Column(name = "project_status", nullable = false, length = 40)
    private String projectStatus = "ACTIVE";

    @Column(name = "verification_status", nullable = false, length = 40)
    private String verificationStatus = "VERIFIED";

    @Column(nullable = false, length = 40)
    private String urgency = "Medium";

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getSpecies() { return species; }
    public void setSpecies(String species) { this.species = species; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public String getLocationName() { return locationName; }
    public void setLocationName(String locationName) { this.locationName = locationName; }

    public BigDecimal getPublicLatitude() { return publicLatitude; }
    public void setPublicLatitude(BigDecimal publicLatitude) { this.publicLatitude = publicLatitude; }

    public BigDecimal getPublicLongitude() { return publicLongitude; }
    public void setPublicLongitude(BigDecimal publicLongitude) { this.publicLongitude = publicLongitude; }

    public BigDecimal getExactLatitude() { return exactLatitude; }
    public void setExactLatitude(BigDecimal exactLatitude) { this.exactLatitude = exactLatitude; }

    public BigDecimal getExactLongitude() { return exactLongitude; }
    public void setExactLongitude(BigDecimal exactLongitude) { this.exactLongitude = exactLongitude; }

    public boolean isSensitiveLocation() { return sensitiveLocation; }
    public void setSensitiveLocation(boolean sensitiveLocation) { this.sensitiveLocation = sensitiveLocation; }

    public String getCoordinatorName() { return coordinatorName; }
    public void setCoordinatorName(String coordinatorName) { this.coordinatorName = coordinatorName; }

    public String getCoordinatorUserId() { return coordinatorUserId; }
    public void setCoordinatorUserId(String coordinatorUserId) { this.coordinatorUserId = coordinatorUserId; }

    public LocalDate getStartDate() { return startDate; }
    public void setStartDate(LocalDate startDate) { this.startDate = startDate; }

    public LocalDate getExpectedCompletionDate() { return expectedCompletionDate; }
    public void setExpectedCompletionDate(LocalDate expectedCompletionDate) { this.expectedCompletionDate = expectedCompletionDate; }

    public BigDecimal getApprovedBudget() { return approvedBudget; }
    public void setApprovedBudget(BigDecimal approvedBudget) { this.approvedBudget = approvedBudget; }

    public BigDecimal getFundingReceived() { return fundingReceived; }
    public void setFundingReceived(BigDecimal fundingReceived) { this.fundingReceived = fundingReceived; }

    public BigDecimal getAmountSpent() { return amountSpent; }
    public void setAmountSpent(BigDecimal amountSpent) { this.amountSpent = amountSpent; }

    public BigDecimal getRemainingFunds() { return remainingFunds; }
    public void setRemainingFunds(BigDecimal remainingFunds) { this.remainingFunds = remainingFunds; }

    public String getProjectStatus() { return projectStatus; }
    public void setProjectStatus(String projectStatus) { this.projectStatus = projectStatus; }

    public String getVerificationStatus() { return verificationStatus; }
    public void setVerificationStatus(String verificationStatus) { this.verificationStatus = verificationStatus; }

    public String getUrgency() { return urgency; }
    public void setUrgency(String urgency) { this.urgency = urgency; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
