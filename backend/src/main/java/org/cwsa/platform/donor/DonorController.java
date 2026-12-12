package org.cwsa.platform.donor;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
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
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class DonorController {

    private final DonorRepository donorRepository;
    private final DonorDocumentRepository documentRepository;
    private final VolunteerRepository volunteerRepository;
    private final DonorFeedbackRepository feedbackRepository;
    private final EmailLogRepository emailLogRepository;
    private final DonorEngagementService engagementService;

    public DonorController(DonorRepository donorRepository,
                           DonorDocumentRepository documentRepository,
                           VolunteerRepository volunteerRepository,
                           DonorFeedbackRepository feedbackRepository,
                           EmailLogRepository emailLogRepository,
                           DonorEngagementService engagementService) {
        this.donorRepository = donorRepository;
        this.documentRepository = documentRepository;
        this.volunteerRepository = volunteerRepository;
        this.feedbackRepository = feedbackRepository;
        this.emailLogRepository = emailLogRepository;
        this.engagementService = engagementService;
    }

    public record UpdateDonorRequest(
            String fullName,
            String mobile,
            String city,
            String state,
            String preferredLanguage,
            String preferredContactMethod,
            Boolean interestTiger,
            Boolean interestElephant,
            Boolean interestForest,
            Boolean interestResearch,
            Boolean interestVolunteer,
            Boolean receiveProjectUpdates,
            Boolean consentMarketing
    ) {}

    public record UploadDocumentRequest(
            @NotBlank String documentType,
            @NotBlank String documentTitle,
            String documentNumber,
            String fileName,
            String fileSize,
            String fileType,
            String storagePath,
            String notes
    ) {}

    public record ReviewDocumentRequest(@NotBlank String status, String staffRemarks) {}

    public record VolunteerRequest(
            @NotBlank String fullName,
            @NotBlank String email,
            String phone,
            String city,
            String state,
            String occupation,
            String skillsCsv,
            String preferredRegion,
            String availability
    ) {}

    public record FeedbackRequest(
            @Min(1) @Max(5) int communicationSatisfaction,
            @Min(1) @Max(5) int impactUnderstanding,
            String suggestedImprovements,
            boolean wouldSupportAnotherProject,
            String rawComments
    ) {}

    @GetMapping("/donors")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    public List<Map<String, Object>> listAllDonors() {
        return donorRepository.findAll().stream().map(this::toDonorSummary).toList();
    }

    @GetMapping("/donors/me")
    @PreAuthorize("hasRole('DONOR')")
    public Map<String, Object> myProfile(@AuthenticationPrincipal CwsaUserDetails user) {
        Donor donor = donorRepository.findByUserId(user.getUserId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor profile not found."));
        return toDonorSummary(donor);
    }

    @GetMapping("/donors/{donorId}")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR','DONOR')")
    public Map<String, Object> getDonor(@PathVariable String donorId,
                                        @AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found: " + donorId));
        enforceDonorAccess(donor, principal);
        return toDonorSummary(donor);
    }

    @PatchMapping("/donors/{donorId}")
    @PreAuthorize("hasAnyRole('ADMIN','DONOR')")
    @Transactional
    public Map<String, Object> updateDonor(@PathVariable String donorId,
                                           @RequestBody UpdateDonorRequest req,
                                           @AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found: " + donorId));
        enforceDonorAccess(donor, principal);

        if (req.fullName() != null) donor.setFullName(req.fullName().trim());
        if (req.mobile() != null) donor.setMobile(req.mobile());
        if (req.city() != null) donor.setCity(req.city());
        if (req.state() != null) donor.setState(req.state());
        if (req.preferredLanguage() != null) donor.setPreferredLanguage(req.preferredLanguage());
        if (req.preferredContactMethod() != null) donor.setPreferredContactMethod(req.preferredContactMethod());
        if (req.interestTiger() != null) donor.setInterestTiger(req.interestTiger());
        if (req.interestElephant() != null) donor.setInterestElephant(req.interestElephant());
        if (req.interestForest() != null) donor.setInterestForest(req.interestForest());
        if (req.interestResearch() != null) donor.setInterestResearch(req.interestResearch());
        if (req.interestVolunteer() != null) donor.setInterestVolunteer(req.interestVolunteer());
        if (req.receiveProjectUpdates() != null) donor.setReceiveProjectUpdates(req.receiveProjectUpdates());
        if (req.consentMarketing() != null) donor.setConsentMarketing(req.consentMarketing());

        return toDonorSummary(donorRepository.save(donor));
    }

    @GetMapping("/donors/{donorId}/documents")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR','DONOR')")
    public List<DonorDocument> listDonorDocuments(@PathVariable String donorId,
                                                  @AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found: " + donorId));
        enforceDonorAccess(donor, principal);
        return documentRepository.findByDonorIdOrderBySubmittedAtDesc(donorId);
    }

    @PostMapping("/donors/{donorId}/documents")
    @PreAuthorize("hasAnyRole('ADMIN','DONOR')")
    @Transactional
    public DonorDocument uploadDonorDocument(@PathVariable String donorId,
                                             @Valid @RequestBody UploadDocumentRequest req,
                                             @AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found: " + donorId));
        enforceDonorAccess(donor, principal);

        DonorDocument doc = new DonorDocument();
        doc.setId(MoneyUtils.nextId("DOC"));
        doc.setDonorId(donor.getId());
        doc.setDocumentType(req.documentType());
        doc.setDocumentTitle(req.documentTitle());
        doc.setDocumentNumber(req.documentNumber());
        doc.setFileName(req.fileName() != null ? req.fileName() : "metadata-only");
        doc.setFileSize(req.fileSize() != null ? req.fileSize() : "Metadata");
        doc.setFileType(req.fileType());
        doc.setStoragePath(req.storagePath());
        doc.setSource(principal.getRole() == Role.ADMIN ? "Staff Logged" : "Donor Portal");
        doc.setStatus("PENDING_REVIEW");
        doc.setNotes(req.notes());
        return documentRepository.save(doc);
    }

    @PatchMapping("/donor-documents/{docId}/review")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    @Transactional
    public DonorDocument reviewDocument(@PathVariable String docId,
                                        @Valid @RequestBody ReviewDocumentRequest req,
                                        @AuthenticationPrincipal CwsaUserDetails principal) {
        DonorDocument doc = documentRepository.findById(docId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Document not found: " + docId));
        String normalized = req.status().trim().toUpperCase();
        if (!List.of("VERIFIED", "NEEDS_CORRECTION", "PENDING_REVIEW").contains(normalized)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid document status: " + req.status());
        }
        doc.setStatus(normalized);
        doc.setStaffRemarks(req.staffRemarks());
        doc.setReviewedBy(principal.getUser().getFullName());
        doc.setReviewedAt(LocalDate.now());
        return documentRepository.save(doc);
    }

    @PostMapping("/volunteers")
    @Transactional
    public Volunteer applyVolunteer(@Valid @RequestBody VolunteerRequest req) {
        Volunteer vol = new Volunteer();
        vol.setId(MoneyUtils.nextId("VOL"));
        vol.setFullName(req.fullName().trim());
        vol.setEmail(req.email().trim().toLowerCase());
        vol.setPhone(req.phone());
        vol.setCity(req.city());
        vol.setState(req.state());
        vol.setOccupation(req.occupation());
        vol.setSkillsCsv(req.skillsCsv());
        vol.setPreferredRegion(req.preferredRegion());
        vol.setAvailability(req.availability());
        vol.setStatus("Under Review");
        return volunteerRepository.save(vol);
    }

    @GetMapping("/volunteers")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    public List<Volunteer> listVolunteers() {
        return volunteerRepository.findAll();
    }

    @PatchMapping("/volunteers/{volId}/approve")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    @Transactional
    public Volunteer approveVolunteer(@PathVariable String volId,
                                      @RequestBody(required = false) Map<String, String> body) {
        Volunteer vol = volunteerRepository.findById(volId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Volunteer not found: " + volId));
        vol.setStatus("Approved");
        if (body != null && body.get("assignedProjectId") != null) {
            vol.setAssignedProjectId(body.get("assignedProjectId"));
        }
        return volunteerRepository.save(vol);
    }

    @PostMapping("/donors/{donorId}/feedback")
    @PreAuthorize("hasAnyRole('DONOR','ADMIN')")
    @Transactional
    public DonorFeedback submitFeedback(@PathVariable String donorId,
                                        @Valid @RequestBody FeedbackRequest req,
                                        @AuthenticationPrincipal CwsaUserDetails principal) {
        Donor donor = donorRepository.findById(donorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor not found: " + donorId));
        enforceDonorAccess(donor, principal);

        DonorFeedback fb = new DonorFeedback();
        fb.setId(MoneyUtils.nextId("FDB"));
        fb.setDonorId(donor.getId());
        fb.setDonorName(donor.getFullName());
        fb.setCommunicationSatisfaction(req.communicationSatisfaction());
        fb.setImpactUnderstanding(req.impactUnderstanding());
        fb.setSuggestedImprovements(req.suggestedImprovements());
        fb.setWouldSupportAnotherProject(req.wouldSupportAnotherProject());
        fb.setRawComments(req.rawComments());
        fb.setSentiment(req.communicationSatisfaction() >= 4 ? "Positive" : (req.communicationSatisfaction() <= 2 ? "Negative" : "Neutral"));
        fb.setCategory(req.communicationSatisfaction() <= 2 ? "Complaints" : "Feedback");
        fb.setStaffResolutionStatus("Pending Review");
        return feedbackRepository.save(fb);
    }

    @GetMapping("/notifications/email-logs")
    @PreAuthorize("hasAnyRole('ADMIN','SUPERVISOR')")
    public List<EmailLog> emailLogs() {
        return emailLogRepository.findAll();
    }

    private void enforceDonorAccess(Donor donor, CwsaUserDetails principal) {
        if (principal.getRole() == Role.DONOR) {
            if (donor.getUserId() == null || !donor.getUserId().equals(principal.getUserId())) {
                throw new ApiException(HttpStatus.FORBIDDEN, "You may only access your own donor profile.");
            }
        }
    }

    private Map<String, Object> toDonorSummary(Donor d) {
        int score = engagementService.calculateScore(d);
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", d.getId());
        m.put("fullName", d.getFullName());
        m.put("email", d.getEmail());
        m.put("mobile", d.getMobile());
        m.put("city", d.getCity());
        m.put("state", d.getState());
        m.put("donorType", d.getDonorType());
        m.put("preferredLanguage", d.getPreferredLanguage());
        m.put("preferredContactMethod", d.getPreferredContactMethod());
        m.put("engagementStatus", d.getEngagementStatus());
        m.put("engagementScore", score);
        m.put("engagementTier", engagementService.determineTier(score));
        m.put("totalContribution", d.getTotalContribution());
        m.put("donationCount", d.getDonationCount());
        m.put("followUpDate", d.getFollowUpDate());
        m.put("interests", Map.of(
                "tiger", d.isInterestTiger(),
                "elephant", d.isInterestElephant(),
                "forest", d.isInterestForest(),
                "research", d.isInterestResearch(),
                "volunteer", d.isInterestVolunteer(),
                "receiveProjectUpdates", d.isReceiveProjectUpdates()
        ));
        return m;
    }
}
