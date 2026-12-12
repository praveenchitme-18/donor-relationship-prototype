package org.cwsa.platform.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "restricted_funds")
public class RestrictedFund {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "project_id", nullable = false, unique = true, length = 64)
    private String projectId;

    @Column(name = "fund_name", nullable = false, length = 255)
    private String fundName;

    @Column(name = "approved_budget", nullable = false, precision = 15, scale = 2)
    private BigDecimal approvedBudget;

    @Column(name = "total_received", nullable = false, precision = 15, scale = 2)
    private BigDecimal totalReceived = BigDecimal.ZERO;

    @Column(name = "total_spent", nullable = false, precision = 15, scale = 2)
    private BigDecimal totalSpent = BigDecimal.ZERO;

    @Column(name = "remaining_balance", nullable = false, precision = 15, scale = 2)
    private BigDecimal remainingBalance = BigDecimal.ZERO;

    @Column(name = "locked_to_project", nullable = false)
    private boolean lockedToProject = true;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getProjectId() { return projectId; }
    public void setProjectId(String projectId) { this.projectId = projectId; }

    public String getFundName() { return fundName; }
    public void setFundName(String fundName) { this.fundName = fundName; }

    public BigDecimal getApprovedBudget() { return approvedBudget; }
    public void setApprovedBudget(BigDecimal approvedBudget) { this.approvedBudget = approvedBudget; }

    public BigDecimal getTotalReceived() { return totalReceived; }
    public void setTotalReceived(BigDecimal totalReceived) { this.totalReceived = totalReceived; }

    public BigDecimal getTotalSpent() { return totalSpent; }
    public void setTotalSpent(BigDecimal totalSpent) { this.totalSpent = totalSpent; }

    public BigDecimal getRemainingBalance() { return remainingBalance; }
    public void setRemainingBalance(BigDecimal remainingBalance) { this.remainingBalance = remainingBalance; }

    public boolean isLockedToProject() { return lockedToProject; }
    public void setLockedToProject(boolean lockedToProject) { this.lockedToProject = lockedToProject; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
