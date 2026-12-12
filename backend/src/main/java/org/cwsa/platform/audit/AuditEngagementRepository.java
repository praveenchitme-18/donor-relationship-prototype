package org.cwsa.platform.audit;

import org.springframework.data.jpa.repository.JpaRepository;

public interface AuditEngagementRepository extends JpaRepository<AuditEngagement, String> {
}
