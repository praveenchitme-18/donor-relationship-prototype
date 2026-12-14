package org.cwsa.platform.project;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectDocumentRepository extends JpaRepository<ProjectDocument, String> {
    List<ProjectDocument> findByProjectIdOrderByUploadedAtDesc(String projectId);
}
