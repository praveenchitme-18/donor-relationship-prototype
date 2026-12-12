package org.cwsa.platform.field;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActivityEvidenceRepository extends JpaRepository<ActivityEvidence, String> {
    List<ActivityEvidence> findByActivityIdOrderByCreatedAtDesc(String activityId);
    List<ActivityEvidence> findByProjectIdOrderByCreatedAtDesc(String projectId);
}
