package org.cwsa.platform.project;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "project_updates")
public class ProjectUpdate {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "project_id", nullable = false, length = 64)
    private String projectId;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(name = "author_name", nullable = false, length = 200)
    private String authorName;

    @Column(nullable = false)
    private boolean verified = true;

    @Column(name = "verification_badge", length = 255)
    private String verificationBadge;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "evidence_ref", length = 255)
    private String evidenceRef;

    @Column(name = "published_date", nullable = false)
    private LocalDate publishedDate = LocalDate.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getProjectId() { return projectId; }
    public void setProjectId(String projectId) { this.projectId = projectId; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getAuthorName() { return authorName; }
    public void setAuthorName(String authorName) { this.authorName = authorName; }

    public boolean isVerified() { return verified; }
    public void setVerified(boolean verified) { this.verified = verified; }

    public String getVerificationBadge() { return verificationBadge; }
    public void setVerificationBadge(String verificationBadge) { this.verificationBadge = verificationBadge; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public String getEvidenceRef() { return evidenceRef; }
    public void setEvidenceRef(String evidenceRef) { this.evidenceRef = evidenceRef; }

    public LocalDate getPublishedDate() { return publishedDate; }
    public void setPublishedDate(LocalDate publishedDate) { this.publishedDate = publishedDate; }
}
