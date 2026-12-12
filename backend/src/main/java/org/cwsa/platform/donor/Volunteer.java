package org.cwsa.platform.donor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "volunteers")
public class Volunteer {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "full_name", nullable = false, length = 200)
    private String fullName;

    @Column(nullable = false, length = 200)
    private String email;

    @Column(length = 50)
    private String phone;

    @Column(length = 120)
    private String city;

    @Column(length = 120)
    private String state;

    @Column(length = 150)
    private String occupation;

    @Column(name = "skills_csv", columnDefinition = "TEXT")
    private String skillsCsv;

    @Column(name = "preferred_region", length = 200)
    private String preferredRegion;

    @Column(length = 120)
    private String availability;

    @Column(nullable = false, length = 40)
    private String status = "Under Review";

    @Column(name = "assigned_project_id", length = 64)
    private String assignedProjectId;

    @Column(name = "applied_date", nullable = false)
    private LocalDate appliedDate = LocalDate.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getCity() { return city; }
    public void setCity(String city) { this.city = city; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getOccupation() { return occupation; }
    public void setOccupation(String occupation) { this.occupation = occupation; }

    public String getSkillsCsv() { return skillsCsv; }
    public void setSkillsCsv(String skillsCsv) { this.skillsCsv = skillsCsv; }

    public String getPreferredRegion() { return preferredRegion; }
    public void setPreferredRegion(String preferredRegion) { this.preferredRegion = preferredRegion; }

    public String getAvailability() { return availability; }
    public void setAvailability(String availability) { this.availability = availability; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getAssignedProjectId() { return assignedProjectId; }
    public void setAssignedProjectId(String assignedProjectId) { this.assignedProjectId = assignedProjectId; }

    public LocalDate getAppliedDate() { return appliedDate; }
    public void setAppliedDate(LocalDate appliedDate) { this.appliedDate = appliedDate; }
}
