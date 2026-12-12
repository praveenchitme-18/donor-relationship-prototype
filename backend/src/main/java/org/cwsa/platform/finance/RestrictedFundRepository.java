package org.cwsa.platform.finance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RestrictedFundRepository extends JpaRepository<RestrictedFund, String> {
    Optional<RestrictedFund> findByProjectId(String projectId);
}
