package org.cwsa.platform.finance;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonationRepository extends JpaRepository<Donation, String> {
    List<Donation> findByDonorIdOrderByDonationDateDesc(String donorId);
    List<Donation> findByProjectIdOrderByDonationDateDesc(String projectId);
}
