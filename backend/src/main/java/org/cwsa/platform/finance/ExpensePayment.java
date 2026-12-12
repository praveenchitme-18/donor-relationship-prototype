package org.cwsa.platform.finance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "expense_payments")
public class ExpensePayment {

    @Id
    @Column(length = 64)
    private String id;

    @Column(name = "expense_id", nullable = false, unique = true, length = 64)
    private String expenseId;

    @Column(name = "payment_reference", nullable = false, length = 120)
    private String paymentReference;

    @Column(name = "payment_method", nullable = false, length = 80)
    private String paymentMethod;

    @Column(name = "paid_amount", nullable = false, precision = 15, scale = 2)
    private BigDecimal paidAmount;

    @Column(name = "paid_date", nullable = false)
    private LocalDate paidDate = LocalDate.now();

    @Column(name = "processed_by_id", nullable = false, length = 64)
    private String processedById;

    @Column(nullable = false)
    private boolean reconciled;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt = Instant.now();

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getExpenseId() { return expenseId; }
    public void setExpenseId(String expenseId) { this.expenseId = expenseId; }

    public String getPaymentReference() { return paymentReference; }
    public void setPaymentReference(String paymentReference) { this.paymentReference = paymentReference; }

    public String getPaymentMethod() { return paymentMethod; }
    public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

    public BigDecimal getPaidAmount() { return paidAmount; }
    public void setPaidAmount(BigDecimal paidAmount) { this.paidAmount = paidAmount; }

    public LocalDate getPaidDate() { return paidDate; }
    public void setPaidDate(LocalDate paidDate) { this.paidDate = paidDate; }

    public String getProcessedById() { return processedById; }
    public void setProcessedById(String processedById) { this.processedById = processedById; }

    public boolean isReconciled() { return reconciled; }
    public void setReconciled(boolean reconciled) { this.reconciled = reconciled; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
