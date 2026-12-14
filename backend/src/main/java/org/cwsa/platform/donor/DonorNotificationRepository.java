package org.cwsa.platform.donor;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonorNotificationRepository extends JpaRepository<DonorNotification, String> {
    List<DonorNotification> findByDonorIdOrderByCreatedAtDesc(String donorId);
}
