package org.cwsa.platform.project;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, String> {
    List<Project> findByCategoryIgnoreCase(String category);
    List<Project> findByProjectStatusIgnoreCase(String projectStatus);
}
