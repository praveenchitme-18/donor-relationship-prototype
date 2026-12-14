package org.cwsa.platform.common;

import org.cwsa.platform.security.CwsaUserDetails;
import org.cwsa.platform.security.Role;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/v1/files")
public class FileController {

    private final FileStorageService storageService;

    public FileController(FileStorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("isAuthenticated()")
    public FileStorageService.StoredFile uploadFile(@RequestParam String category,
                                                    @RequestParam("file") MultipartFile file,
                                                    @AuthenticationPrincipal CwsaUserDetails principal) {
        String norm = category.trim().toLowerCase();
        if (principal.getRole() == Role.DONOR && !"kyc".equals(norm)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Donors may only upload KYC files.");
        }
        if ("invoices".equals(norm) && principal.getRole() != Role.ADMIN && principal.getRole() != Role.FINANCE_OFFICER) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Only Admin or Finance staff can upload invoice files.");
        }
        return storageService.store(norm, file);
    }

    @GetMapping("/{category}/{filename}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<Resource> downloadFile(@PathVariable String category,
                                                 @PathVariable String filename,
                                                 @AuthenticationPrincipal CwsaUserDetails principal) {
        String norm = category.trim().toLowerCase();
        if ("invoices".equals(norm) && principal.getRole() == Role.DONOR) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Confidential invoice files are restricted from donors.");
        }
        Resource res = storageService.loadAsResource(norm, filename);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + res.getFilename() + "\"")
                .body(res);
    }
}
