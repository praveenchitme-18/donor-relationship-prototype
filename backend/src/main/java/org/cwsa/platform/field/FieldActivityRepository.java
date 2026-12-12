package org.cwsa.platform.field;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FieldActivityRepository extends JpaRepository<FieldActivity, String> {
    List<FieldActivity> findByAssignedOfficerIdOrderByPlannedDateAsc(String officerId);
    List<FieldActivity> findByProjectIdOrderByPlannedDateAsc(String projectId);
    List<FieldActivity> findByStatusOrderByUpdatedAtDesc(ActivityStatus status);
}
