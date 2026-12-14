package org.cwsa.platform.finance;

import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.donor.Donor;
import org.cwsa.platform.donor.DonorRepository;
import org.cwsa.platform.security.CwsaUserDetails;
import org.cwsa.platform.security.Role;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class DonationController {

    private final DonationFundService donationFundService;
    private final DonationRepository donationRepository;
    private final RestrictedFundRepository restrictedFundRepository;
    private final FundTransactionRepository fundTransactionRepository;
    private final DonorRepository donorRepository;

    public DonationController(DonationFundService donationFundService,
                              DonationRepository donationRepository,
                              RestrictedFundRepository restrictedFundRepository,
                              FundTransactionRepository fundTransactionRepository,
                              DonorRepository donorRepository) {
        this.donationFundService = donationFundService;
        this.donationRepository = donationRepository;
        this.restrictedFundRepository = restrictedFundRepository;
        this.fundTransactionRepository = fundTransactionRepository;
        this.donorRepository = donorRepository;
    }

    public record CreateDonationRequest(
            String donorId,
            @NotBlank String projectId,
            String campaignId,
            @NotNull @DecimalMin("1.00") BigDecimal amount,
            @NotBlank String paymentMethod,
            String paymentReference,
            boolean verifiedPayment,
            String purpose,
            boolean recurring,
            String recurrenceFrequency
    ) {}

    public record TransferAttemptRequest(@NotBlank String targetProjectId) {}

    @PostMapping("/donations")
    @PreAuthorize("hasAnyRole('DONOR','ADMIN','FINANCE_OFFICER')")
    public Donation createDonation(@Valid @RequestBody CreateDonationRequest req,
                                   @AuthenticationPrincipal CwsaUserDetails principal) {
        String effectiveDonorId = req.donorId();
        if (principal.getRole() == Role.DONOR) {
            Donor donor = donorRepository.findByUserId(principal.getUserId())
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor profile not found for account."));
            effectiveDonorId = donor.getId();
        }
        if (effectiveDonorId == null || effectiveDonorId.isBlank()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "donorId is required.");
        }
        boolean allowImmediateVerify = req.verifiedPayment() && (principal.getRole() == Role.ADMIN || principal.getRole() == Role.FINANCE_OFFICER);
        return donationFundService.recordDonation(
                effectiveDonorId,
                req.projectId(),
                req.campaignId(),
                req.amount(),
                req.paymentMethod(),
                req.paymentReference(),
                allowImmediateVerify,
                req.purpose(),
                req.recurring(),
                req.recurrenceFrequency(),
                principal.getUser().getFullName()
        );
    }

    @PatchMapping("/donations/{donationId}/verify")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER')")
    public Donation verifyDonation(@PathVariable String donationId,
                                   @RequestBody(required = false) Map<String, String> body,
                                   @AuthenticationPrincipal CwsaUserDetails principal) {
        String ref = body != null ? body.get("paymentReference") : null;
        return donationFundService.verifyPendingDonation(donationId, ref, principal.getUser().getFullName());
    }

    @GetMapping("/donations")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR','DONOR')")
    public List<Donation> listDonations(@AuthenticationPrincipal CwsaUserDetails principal) {
        if (principal.getRole() == Role.DONOR) {
            Donor donor = donorRepository.findByUserId(principal.getUserId())
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor profile not found."));
            return donationRepository.findByDonorIdOrderByDonationDateDesc(donor.getId());
        }
        return donationRepository.findAll();
    }

    @GetMapping("/donations/{donationId}/impact-journey")
    @PreAuthorize("hasAnyRole('DONOR','ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public Map<String, Object> impactJourney(@PathVariable String donationId,
                                             @AuthenticationPrincipal CwsaUserDetails principal) {
        enforceDonorOwnsDonation(donationId, principal);
        return donationFundService.buildImpactJourney(donationId);
    }

    @GetMapping("/donations/{donationId}/receipt")
    @PreAuthorize("hasAnyRole('DONOR','ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public Map<String, Object> receipt(@PathVariable String donationId,
                                       @AuthenticationPrincipal CwsaUserDetails principal) {
        enforceDonorOwnsDonation(donationId, principal);
        return donationFundService.buildReceipt(donationId);
    }

    private void enforceDonorOwnsDonation(String donationId, CwsaUserDetails principal) {
        if (principal.getRole() != Role.DONOR) {
            return;
        }
        Donation d = donationRepository.findById(donationId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donation not found: " + donationId));
        Donor donor = donorRepository.findByUserId(principal.getUserId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Donor profile not found."));
        if (!d.getDonorId().equals(donor.getId())) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You may only access your own donation records.");
        }
    }

    @GetMapping("/funds")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','SUPERVISOR','EXTERNAL_AUDITOR')")
    public List<RestrictedFund> listFunds() {
        return restrictedFundRepository.findAll();
    }

    @GetMapping("/funds/{fundId}/transactions")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER','EXTERNAL_AUDITOR')")
    public List<FundTransaction> fundTransactions(@PathVariable String fundId) {
        return fundTransactionRepository.findByRestrictedFundIdOrderByCreatedAtDesc(fundId);
    }

    @PostMapping("/funds/{fundId}/transfer")
    @PreAuthorize("hasAnyRole('ADMIN','FINANCE_OFFICER')")
    public void attemptTransfer(@PathVariable String fundId, @Valid @RequestBody TransferAttemptRequest req) {
        donationFundService.rejectRestrictedFundTransfer(fundId, req.targetProjectId());
    }
}
