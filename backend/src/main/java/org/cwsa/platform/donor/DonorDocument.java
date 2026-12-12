package org.cwsa.platform.donor;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "donor_documents")
public class DonorDocument {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "donor_id", nullable = false, length = 64)
    private String donorId;

    @Column(name = "document_type", nullable = false, length = 100)
    private String documentType;

    @Column(name = "document_title", nullable = false, length = 255)
    private String documentTitle;

    @Column(name = "document_number", length = 120)
    private String documentNumber;

    @Column(name = "file_name", length = 255)
    private String fileName;

    @Column(name = "file_size", length = 60)
    private String fileSize;

    @Column(name = "file_type", length = 120)
    private String fileType;

    @Column(name = "storage_path", length = 500)
    private String storagePath;

    @Column(name = "submitted_at", nullable = false)
    private LocalDate submittedAt = LocalDate.now();

    @Column(nullable = false, length = 80)
    private String source = "Donor Portal";

    @Column(nullable = false, length = 40)
    private String status = "PENDING_REVIEW";

    @Column(name = "reviewed_by", length = 200)
    private String reviewedBy;

    @Column(name = "reviewed_at")
    private LocalDate reviewedAt;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "staff_remarks", columnDefinition = "TEXT")
    private String staffRemarks;

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getDonorId() { return donorId; }
    public void setDonorId(String donorId) { this.donorId = donorId; }

    public String getDocumentType() { return documentType; }
    public void setDocumentType(String documentType) { this.documentType = documentType; }

    public String getDocumentTitle() { return documentTitle; }
    public void setDocumentTitle(String documentTitle) { this.documentTitle = documentTitle; }

    public String getDocumentNumber() { return documentNumber; }
    public void setDocumentNumber(String documentNumber) { this.documentNumber = documentNumber; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getFileSize() { return fileSize; }
    public void setFileSize(String fileSize) { this.fileSize = fileSize; }

    public String getFileType() { return fileType; }
    public void setFileType(String fileType) { this.fileType = fileType; }

    public String getStoragePath() { return storagePath; }
    public void setStoragePath(String storagePath) { this.storagePath = storagePath; }

    public LocalDate getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(LocalDate submittedAt) { this.submittedAt = submittedAt; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getReviewedBy() { return reviewedBy; }
    public void setReviewedBy(String reviewedBy) { this.reviewedBy = reviewedBy; }

    public LocalDate getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(LocalDate reviewedAt) { this.reviewedAt = reviewedAt; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public String getStaffRemarks() { return staffRemarks; }
    public void setStaffRemarks(String staffRemarks) { this.staffRemarks = staffRemarks; }
}
