package org.cwsa.platform.project;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectUpdateRepository extends JpaRepository<ProjectUpdate, String> {
    List<ProjectUpdate> findByProjectIdOrderByPublishedDateDesc(String projectId);
}
