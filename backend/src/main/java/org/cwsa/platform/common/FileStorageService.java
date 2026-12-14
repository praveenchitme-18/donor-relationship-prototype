package org.cwsa.platform.common;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Set;
import java.util.UUID;

@Service
public class FileStorageService {

    private static final Set<String> ALLOWED_CATEGORIES = Set.of("evidence", "invoices", "kyc", "projects");
    private final Path rootDir;

    public FileStorageService(@Value("${cwsa.storage.upload-dir:./uploads}") String uploadDir) {
        this.rootDir = Path.of(uploadDir).toAbsolutePath().normalize();
    }

    public StoredFile store(String rawCategory, MultipartFile file) {
        String category = normalizeCategory(rawCategory);
        if (file == null || file.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Uploaded file must not be empty.");
        }
        String original = StringUtils.cleanPath(file.getOriginalFilename() == null ? "file" : file.getOriginalFilename());
        String baseName = Path.of(original).getFileName().toString().replaceAll("[^a-zA-Z0-9._-]", "_");
        String storedName = UUID.randomUUID().toString().substring(0, 8) + "_" + baseName;
        try {
            Path dir = rootDir.resolve(category).normalize();
            Files.createDirectories(dir);
            Path target = dir.resolve(storedName).normalize();
            if (!target.startsWith(dir)) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid file path.");
            }
            Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
            return new StoredFile(
                    category,
                    storedName,
                    original,
                    file.getContentType() != null ? file.getContentType() : "application/octet-stream",
                    file.getSize(),
                    "/api/v1/files/" + category + "/" + storedName
            );
        } catch (IOException ex) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to store file: " + ex.getMessage());
        }
    }

    public Resource loadAsResource(String rawCategory, String filename) {
        String category = normalizeCategory(rawCategory);
        String safeFile = Path.of(filename).getFileName().toString();
        Path dir = rootDir.resolve(category).normalize();
        Path target = dir.resolve(safeFile).normalize();
        if (!target.startsWith(dir) || !Files.exists(target)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Stored file not found.");
        }
        try {
            return new UrlResource(target.toUri());
        } catch (MalformedURLException ex) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Invalid file URL.");
        }
    }

    private String normalizeCategory(String rawCategory) {
        String category = rawCategory == null ? "" : rawCategory.trim().toLowerCase();
        if (!ALLOWED_CATEGORIES.contains(category)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Category must be one of: evidence, invoices, kyc, projects");
        }
        return category;
    }

    public record StoredFile(
            String category,
            String storedName,
            String originalName,
            String contentType,
            long sizeBytes,
            String storageUrl
    ) {}
}
