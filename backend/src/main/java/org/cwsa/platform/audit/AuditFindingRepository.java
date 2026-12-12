package org.cwsa.platform.audit;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditFindingRepository extends JpaRepository<AuditFinding, String> {
    List<AuditFinding> findByEngagementIdOrderByCreatedAtDesc(String engagementId);
}
