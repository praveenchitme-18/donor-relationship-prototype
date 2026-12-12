package org.cwsa.platform.field;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActivityVerificationRepository extends JpaRepository<ActivityVerification, Long> {
    List<ActivityVerification> findByActivityIdOrderByVerifiedAtDesc(String activityId);
}
