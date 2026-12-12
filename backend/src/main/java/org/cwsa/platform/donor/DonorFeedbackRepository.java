package org.cwsa.platform.donor;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonorFeedbackRepository extends JpaRepository<DonorFeedback, String> {
    List<DonorFeedback> findByDonorId(String donorId);
}
