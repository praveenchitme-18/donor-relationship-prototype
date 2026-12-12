package org.cwsa.platform.finance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FundTransactionRepository extends JpaRepository<FundTransaction, Long> {
    List<FundTransaction> findByRestrictedFundIdOrderByCreatedAtDesc(String restrictedFundId);
    List<FundTransaction> findByProjectIdOrderByCreatedAtDesc(String projectId);
}
