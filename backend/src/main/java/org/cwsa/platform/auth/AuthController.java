package org.cwsa.platform.auth;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.donor.Donor;
import org.cwsa.platform.donor.DonorRepository;
import org.cwsa.platform.security.AppUser;
import org.cwsa.platform.security.AppUserRepository;
import org.cwsa.platform.security.CwsaUserDetails;
import org.cwsa.platform.security.JwtService;
import org.cwsa.platform.security.Role;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final AppUserRepository userRepository;
    private final DonorRepository donorRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(AuthenticationManager authenticationManager,
                          AppUserRepository userRepository,
                          DonorRepository donorRepository,
                          PasswordEncoder passwordEncoder,
                          JwtService jwtService) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.donorRepository = donorRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}

    public record RegisterDonorRequest(
            @NotBlank String fullName,
            @NotBlank @Email String email,
            @NotBlank @Size(min = 6) String password,
            String mobile,
            String city,
            String state,
            String donorType,
            String preferredLanguage
    ) {}

    public record AuthResponse(String token, String userId, String fullName, String email, Role role, String donorId) {}

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        Authentication auth = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.email(), request.password()));
        CwsaUserDetails details = (CwsaUserDetails) auth.getPrincipal();
        AppUser user = details.getUser();
        String donorId = donorRepository.findByUserId(user.getId()).map(Donor::getId).orElse(null);
        return new AuthResponse(jwtService.generateToken(user), user.getId(), user.getFullName(), user.getEmail(), user.getRole(), donorId);
    }

    @PostMapping("/register")
    @Transactional
    public AuthResponse registerDonor(@Valid @RequestBody RegisterDonorRequest request) {
        if (userRepository.existsByEmailIgnoreCase(request.email())) {
            throw new ApiException(HttpStatus.CONFLICT, "Account already exists for this email.");
        }
        AppUser user = new AppUser();
        user.setId(MoneyUtils.nextId("USR-DON"));
        user.setFullName(request.fullName().trim());
        user.setEmail(request.email().trim().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(Role.DONOR);
        user.setTitle("Wildlife Guardian Donor");
        user.setPermissionsCsv("DONOR_PORTAL,VIEW_OWN_DONATIONS,UPLOAD_KYC,VIEW_IMPACT_JOURNEY");
        userRepository.save(user);

        Donor donor = donorRepository.findByEmailIgnoreCase(user.getEmail()).orElseGet(() -> {
            Donor created = new Donor();
            created.setId(MoneyUtils.nextId("DNR"));
            return created;
        });
        donor.setUserId(user.getId());
        donor.setFullName(user.getFullName());
        donor.setEmail(user.getEmail());
        donor.setMobile(request.mobile());
        donor.setCity(request.city() != null ? request.city() : "Dehradun");
        donor.setState(request.state() != null ? request.state() : "Uttarakhand");
        donor.setDonorType(request.donorType() != null ? request.donorType() : "Individual");
        donor.setPreferredLanguage(request.preferredLanguage() != null ? request.preferredLanguage() : "English");
        donorRepository.save(donor);

        return new AuthResponse(jwtService.generateToken(user), user.getId(), user.getFullName(), user.getEmail(), user.getRole(), donor.getId());
    }

    @GetMapping("/me")
    public Map<String, Object> me(Authentication authentication) {
        if (authentication == null || !(authentication.getPrincipal() instanceof CwsaUserDetails details)) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Not authenticated");
        }
        AppUser user = details.getUser();
        String donorId = donorRepository.findByUserId(user.getId()).map(Donor::getId).orElse("");
        return Map.of(
                "userId", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail(),
                "role", user.getRole().name(),
                "title", user.getTitle() == null ? "" : user.getTitle(),
                "donorId", donorId
        );
    }
}
