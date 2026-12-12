package org.cwsa.platform.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "bank_reconciliations")
public class BankReconciliation {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "payment_id", nullable = false, length = 64)
    private String paymentId;

    @Column(name = "statement_ref", nullable = false, length = 120)
    private String statementRef;

    @Column(name = "statement_date", nullable = false)
    private LocalDate statementDate;

    @Column(name = "statement_amount", nullable = false, precision = 15, scale = 2)
    private BigDecimal statementAmount;

    @Column(nullable = false, length = 40)
    private String status;

    @Column(name = "reconciled_by_id", nullable = false, length = 64)
    private String reconciledById;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(name = "reconciled_at", nullable = false)
    private Instant reconciledAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getPaymentId() { return paymentId; }
    public void setPaymentId(String paymentId) { this.paymentId = paymentId; }

    public String getStatementRef() { return statementRef; }
    public void setStatementRef(String statementRef) { this.statementRef = statementRef; }

    public LocalDate getStatementDate() { return statementDate; }
    public void setStatementDate(LocalDate statementDate) { this.statementDate = statementDate; }

    public BigDecimal getStatementAmount() { return statementAmount; }
    public void setStatementAmount(BigDecimal statementAmount) { this.statementAmount = statementAmount; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getReconciledById() { return reconciledById; }
    public void setReconciledById(String reconciledById) { this.reconciledById = reconciledById; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public Instant getReconciledAt() { return reconciledAt; }
    public void setReconciledAt(Instant reconciledAt) { this.reconciledAt = reconciledAt; }
}
