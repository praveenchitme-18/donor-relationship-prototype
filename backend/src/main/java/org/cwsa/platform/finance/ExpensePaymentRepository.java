package org.cwsa.platform.finance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ExpensePaymentRepository extends JpaRepository<ExpensePayment, String> {
    Optional<ExpensePayment> findByExpenseId(String expenseId);
}
