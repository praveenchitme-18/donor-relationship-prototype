package org.cwsa.platform.project;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.finance.RestrictedFund;
import org.cwsa.platform.finance.RestrictedFundRepository;
import org.cwsa.platform.security.CwsaUserDetails;
import org.cwsa.platform.security.Role;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class ProjectController {

    private final ProjectRepository projectRepository;
    private final ProjectMilestoneRepository milestoneRepository;
    private final CampaignRepository campaignRepository;
    private final ProjectUpdateRepository updateRepository;
    private final ProjectDocumentRepository documentRepository;
    private final RestrictedFundRepository restrictedFundRepository;

    public ProjectController(ProjectRepository projectRepository,
                             ProjectMilestoneRepository milestoneRepository,
                             CampaignRepository campaignRepository,
                             ProjectUpdateRepository updateRepository,
                             ProjectDocumentRepository documentRepository,
                             RestrictedFundRepository restrictedFundRepository) {
        this.projectRepository = projectRepository;
        this.milestoneRepository = milestoneRepository;
        this.campaignRepository = campaignRepository;
        this.updateRepository = updateRepository;
        this.documentRepository = documentRepository;
        this.restrictedFundRepository = restrictedFundRepository;
    }

    public record CreateProjectRequest(
            @NotBlank String name,
            String species,
            @NotBlank String category,
            String description,
            String summary,
            @NotBlank String locationName,
            BigDecimal publicLatitude,
            BigDecimal publicLongitude,
            BigDecimal exactLatitude,
            BigDecimal exactLongitude,
            boolean sensitiveLocation,
            String coordinatorName,
            LocalDate startDate,
            LocalDate expectedCompletionDate,
            @NotNull @DecimalMin("1.00") BigDecimal approvedBudget,
            String urgency
    ) {}

    public record CreateMilestoneRequest(
            @NotBlank String name,
            @NotBlank String milestoneType,
            String targetMetric,
            LocalDate plannedDate
    ) {}

    public record CreateCampaignRequest(
            @NotBlank String title,
            @NotBlank String category,
            @NotNull @DecimalMin("1.00") BigDecimal targetAmount,
            LocalDate deadline,
            String urgency,
            String summary,
            @NotBlank String relatedProjectId
    ) {}

    public record UpdateProjectRequest(
            String description,
            String coordinatorName,
            LocalDate expectedCompletionDate,
            @DecimalMin("1.00") BigDecimal approvedBudget,
            String projectStatus,
            String urgency
    ) {}

    public record CreateProjectDocumentRequest(
            @NotBlank String title,
            @NotBlank String documentType,
            @NotBlank String fileName,
            String fileType,
            String fileSize,
            @NotBlank String storageUrl,
            boolean confidential
    ) {}

    public record CreateProjectUpdateRequest(
            @NotBlank String title,
            @NotBlank String content,
            String verificationBadge,
            String evidenceRef
    ) {}

    @GetMapping("/projects")
    public List<Map<String, Object>> listProjects(@RequestParam(required = false) String category,
                                                  @RequestParam(required = false) String status,
                                                  @AuthenticationPrincipal CwsaUserDetails principal) {
        boolean staffOrAuditor = isStaffOrAuditor(principal);
        return projectRepository.findAll().stream()
                .filter(p -> category == null || p.getCategory().equalsIgnoreCase(category))
                .filter(p -> status == null || p.getProjectStatus().equalsIgnoreCase(status))
                .map(p -> toProjectDto(p, staffOrAuditor))
                .toList();
    }

    @GetMapping("/projects/{projectId}")
    public Map<String, Object> getProject(@PathVariable String projectId,
                                          @AuthenticationPrincipal CwsaUserDetails principal) {
        Project p = projectRepository.findById(projectId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId));
        Map<String, Object> dto = toProjectDto(p, isStaffOrAuditor(principal));
        dto.put("milestones", milestoneRepository.findByProjectIdOrderByPlannedDateAsc(projectId));
        dto.put("verifiedUpdates", updateRepository.findByProjectIdOrderByPublishedDateDesc(projectId));
        boolean staffOrAuditor = isStaffOrAuditor(principal);
        dto.put("documents", documentRepository.findByProjectIdOrderByUploadedAtDesc(projectId).stream()
                .filter(d -> staffOrAuditor || !d.isConfidential())
                .toList());
        return dto;
    }

    @PostMapping("/projects")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public Map<String, Object> createProject(@Valid @RequestBody CreateProjectRequest req,
                                             @AuthenticationPrincipal CwsaUserDetails principal) {
        Project p = new Project();
        p.setId(MoneyUtils.nextId("PROJ"));
        p.setName(req.name().trim());
        p.setSpecies(req.species());
        p.setCategory(req.category().trim());
        p.setDescription(req.description());
        p.setSummary(req.summary());
        p.setLocationName(req.locationName().trim());
        p.setPublicLatitude(req.publicLatitude());
        p.setPublicLongitude(req.publicLongitude());
        p.setExactLatitude(req.exactLatitude());
        p.setExactLongitude(req.exactLongitude());
        p.setSensitiveLocation(req.sensitiveLocation());
        p.setCoordinatorName(req.coordinatorName() != null ? req.coordinatorName() : principal.getUser().getFullName());
        p.setCoordinatorUserId(principal.getUserId());
        p.setStartDate(req.startDate() != null ? req.startDate() : LocalDate.now());
        p.setExpectedCompletionDate(req.expectedCompletionDate());
        p.setApprovedBudget(MoneyUtils.scale(req.approvedBudget()));
        p.setUrgency(req.urgency() != null ? req.urgency() : "Medium");
        p.setProjectStatus("ACTIVE");
        p.setVerificationStatus("VERIFIED");
        projectRepository.save(p);

        RestrictedFund fund = new RestrictedFund();
        fund.setId(MoneyUtils.nextId("FUND"));
        fund.setProjectId(p.getId());
        fund.setFundName(p.getName() + " Restricted Fund");
        fund.setApprovedBudget(p.getApprovedBudget());
        fund.setLockedToProject(true);
        restrictedFundRepository.save(fund);

        return toProjectDto(p, true);
    }

    @PatchMapping("/projects/{projectId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public Map<String, Object> updateProject(@PathVariable String projectId,
                                             @Valid @RequestBody UpdateProjectRequest req) {
        Project p = projectRepository.findById(projectId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId));
        if (req.description() != null) p.setDescription(req.description().trim());
        if (req.coordinatorName() != null) p.setCoordinatorName(req.coordinatorName().trim());
        if (req.expectedCompletionDate() != null) p.setExpectedCompletionDate(req.expectedCompletionDate());
        if (req.projectStatus() != null) p.setProjectStatus(req.projectStatus().trim().toUpperCase());
        if (req.urgency() != null) p.setUrgency(req.urgency().trim());
        if (req.approvedBudget() != null) {
            BigDecimal scaled = MoneyUtils.scale(req.approvedBudget());
            p.setApprovedBudget(scaled);
            restrictedFundRepository.findByProjectId(projectId).ifPresent(f -> {
                f.setApprovedBudget(scaled);
                restrictedFundRepository.save(f);
            });
        }
        projectRepository.save(p);
        return toProjectDto(p, true);
    }

    @GetMapping("/projects/{projectId}/documents")
    public List<ProjectDocument> listProjectDocuments(@PathVariable String projectId,
                                                      @AuthenticationPrincipal CwsaUserDetails principal) {
        if (!projectRepository.existsById(projectId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId);
        }
        boolean staffOrAuditor = isStaffOrAuditor(principal);
        return documentRepository.findByProjectIdOrderByUploadedAtDesc(projectId).stream()
                .filter(d -> staffOrAuditor || !d.isConfidential())
                .toList();
    }

    @PostMapping("/projects/{projectId}/documents")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    @Transactional
    public ProjectDocument addProjectDocument(@PathVariable String projectId,
                                              @Valid @RequestBody CreateProjectDocumentRequest req,
                                              @AuthenticationPrincipal CwsaUserDetails principal) {
        if (!projectRepository.existsById(projectId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId);
        }
        ProjectDocument doc = new ProjectDocument();
        doc.setId(MoneyUtils.nextId("PDOC"));
        doc.setProjectId(projectId);
        doc.setTitle(req.title().trim());
        doc.setDocumentType(req.documentType().trim().toUpperCase());
        doc.setFileName(req.fileName().trim());
        doc.setFileType(req.fileType());
        doc.setFileSize(req.fileSize());
        doc.setStorageUrl(req.storageUrl().trim());
        doc.setConfidential(req.confidential());
        doc.setUploadedById(principal.getUserId());
        return documentRepository.save(doc);
    }

    @PostMapping("/projects/{projectId}/updates")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    @Transactional
    public ProjectUpdate publishProjectUpdate(@PathVariable String projectId,
                                              @Valid @RequestBody CreateProjectUpdateRequest req,
                                              @AuthenticationPrincipal CwsaUserDetails principal) {
        if (!projectRepository.existsById(projectId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId);
        }
        ProjectUpdate upd = new ProjectUpdate();
        upd.setId(MoneyUtils.nextId("UPD"));
        upd.setProjectId(projectId);
        upd.setTitle(req.title().trim());
        upd.setContent(req.content().trim());
        upd.setAuthorName(principal.getUser().getFullName());
        upd.setVerified(true);
        upd.setVerificationBadge(req.verificationBadge() != null ? req.verificationBadge() : "Verified by CWSA Conservation Supervisor");
        upd.setEvidenceRef(req.evidenceRef());
        upd.setPublishedDate(LocalDate.now());
        return updateRepository.save(upd);
    }

    @PostMapping("/projects/{projectId}/milestones")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    @Transactional
    public ProjectMilestone addMilestone(@PathVariable String projectId,
                                         @Valid @RequestBody CreateMilestoneRequest req) {
        if (!projectRepository.existsById(projectId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Project not found: " + projectId);
        }
        String type = req.milestoneType().trim().toUpperCase();
        if (!"OUTPUT".equals(type) && !"OUTCOME".equals(type)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "milestoneType must be OUTPUT or OUTCOME");
        }
        ProjectMilestone m = new ProjectMilestone();
        m.setProjectId(projectId);
        m.setName(req.name().trim());
        m.setMilestoneType(type);
        m.setTargetMetric(req.targetMetric());
        m.setPlannedDate(req.plannedDate());
        m.setStatus("PLANNED");
        return milestoneRepository.save(m);
    }

    @PatchMapping("/milestones/{milestoneId}/verify")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    @Transactional
    public ProjectMilestone verifyMilestone(@PathVariable Long milestoneId,
                                            @RequestBody(required = false) Map<String, String> body,
                                            @AuthenticationPrincipal CwsaUserDetails principal) {
        ProjectMilestone m = milestoneRepository.findById(milestoneId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Milestone not found: " + milestoneId));
        m.setStatus("VERIFIED");
        if (body != null && body.get("achievedMetric") != null) {
            m.setAchievedMetric(body.get("achievedMetric"));
        }
        m.setCompletedDate(LocalDate.now());
        m.setVerifiedBy(principal.getUser().getFullName());
        m.setVerifiedAt(Instant.now());
        return milestoneRepository.save(m);
    }

    @GetMapping("/campaigns")
    public List<Campaign> listCampaigns() {
        return campaignRepository.findAll();
    }

    @PostMapping("/campaigns")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public Campaign createCampaign(@Valid @RequestBody CreateCampaignRequest req) {
        if (!projectRepository.existsById(req.relatedProjectId())) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Related project not found: " + req.relatedProjectId());
        }
        Campaign c = new Campaign();
        c.setId(MoneyUtils.nextId("CAMP"));
        c.setTitle(req.title().trim());
        c.setCategory(req.category().trim());
        c.setTargetAmount(MoneyUtils.scale(req.targetAmount()));
        c.setDeadline(req.deadline());
        c.setUrgency(req.urgency() != null ? req.urgency() : "Normal");
        c.setSummary(req.summary());
        c.setRelatedProjectId(req.relatedProjectId());
        return campaignRepository.save(c);
    }

    private boolean isStaffOrAuditor(CwsaUserDetails principal) {
        if (principal == null) return false;
        Role r = principal.getRole();
        return r == Role.ADMIN || r == Role.SUPERVISOR || r == Role.FIELD_OFFICER || r == Role.EXTERNAL_AUDITOR;
    }

    private Map<String, Object> toProjectDto(Project p, boolean includeSensitiveCoords) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", p.getId());
        m.put("name", p.getName());
        m.put("species", p.getSpecies());
        m.put("category", p.getCategory());
        m.put("description", p.getDescription());
        m.put("summary", p.getSummary());
        m.put("locationName", p.getLocationName());
        m.put("publicLatitude", p.getPublicLatitude());
        m.put("publicLongitude", p.getPublicLongitude());
        m.put("sensitiveLocation", p.isSensitiveLocation());
        if (includeSensitiveCoords || !p.isSensitiveLocation()) {
            m.put("exactLatitude", p.getExactLatitude());
            m.put("exactLongitude", p.getExactLongitude());
        } else {
            m.put("coordinateRedactionNotice", "Exact wildlife coordinates are masked for public protection.");
        }
        m.put("coordinatorName", p.getCoordinatorName());
        m.put("startDate", p.getStartDate());
        m.put("expectedCompletionDate", p.getExpectedCompletionDate());
        m.put("approvedBudget", p.getApprovedBudget());
        m.put("fundingReceived", p.getFundingReceived());
        m.put("amountSpent", p.getAmountSpent());
        m.put("remainingFunds", p.getRemainingFunds());
        m.put("projectStatus", p.getProjectStatus());
        m.put("verificationStatus", p.getVerificationStatus());
        m.put("urgency", p.getUrgency());
        m.put("imageUrl", p.getImageUrl());
        return m;
    }
}
