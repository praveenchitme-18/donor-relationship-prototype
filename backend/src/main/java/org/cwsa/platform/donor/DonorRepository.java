package org.cwsa.platform.donor;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DonorRepository extends JpaRepository<Donor, String> {
    Optional<Donor> findByUserId(String userId);
    Optional<Donor> findByEmailIgnoreCase(String email);
}
