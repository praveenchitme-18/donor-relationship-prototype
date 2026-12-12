package org.cwsa.platform.field;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActivityStatusHistoryRepository extends JpaRepository<ActivityStatusHistory, Long> {
    List<ActivityStatusHistory> findByActivityIdOrderByChangedAtAsc(String activityId);
}
