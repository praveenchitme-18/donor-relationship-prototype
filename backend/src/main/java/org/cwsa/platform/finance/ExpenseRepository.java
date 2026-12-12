package org.cwsa.platform.finance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ExpenseRepository extends JpaRepository<Expense, String> {
    List<Expense> findByProjectIdOrderByCreatedAtDesc(String projectId);
    List<Expense> findByProjectIdAndStatusInOrderByCreatedAtDesc(String projectId, List<String> statuses);
}
