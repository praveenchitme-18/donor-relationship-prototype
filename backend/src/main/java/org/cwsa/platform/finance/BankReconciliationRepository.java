package org.cwsa.platform.finance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BankReconciliationRepository extends JpaRepository<BankReconciliation, String> {
    List<BankReconciliation> findByPaymentIdOrderByReconciledAtDesc(String paymentId);
}
