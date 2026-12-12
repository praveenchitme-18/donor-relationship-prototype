package org.cwsa.platform.donor;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VolunteerRepository extends JpaRepository<Volunteer, String> {
    Optional<Volunteer> findByEmailIgnoreCase(String email);
}
