package org.cwsa.platform.donor;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonorDocumentRepository extends JpaRepository<DonorDocument, String> {
    List<DonorDocument> findByDonorIdOrderBySubmittedAtDesc(String donorId);
    List<DonorDocument> findByStatusOrderBySubmittedAtDesc(String status);
}
