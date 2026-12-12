package org.cwsa.platform.audit;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditEvidenceRequestRepository extends JpaRepository<AuditEvidenceRequest, String> {
    List<AuditEvidenceRequest> findByEngagementIdOrderByCreatedAtDesc(String engagementId);
}
