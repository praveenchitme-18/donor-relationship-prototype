package org.cwsa.platform.audit;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditReportRepository extends JpaRepository<AuditReport, String> {
    List<AuditReport> findByEngagementIdOrderBySubmittedAtDesc(String engagementId);
}
