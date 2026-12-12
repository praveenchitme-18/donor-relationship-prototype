package org.cwsa.platform.finance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExpenseAuditLogRepository extends JpaRepository<ExpenseAuditLog, Long> {
    List<ExpenseAuditLog> findByExpenseIdOrderByCreatedAtAsc(String expenseId);
}
