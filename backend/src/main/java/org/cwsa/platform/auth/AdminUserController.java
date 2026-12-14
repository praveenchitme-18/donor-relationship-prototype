package org.cwsa.platform.auth;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import org.cwsa.platform.common.ApiException;
import org.cwsa.platform.common.MoneyUtils;
import org.cwsa.platform.security.AppUser;
import org.cwsa.platform.security.AppUserRepository;
import org.cwsa.platform.security.Role;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin/users")
public class AdminUserController {

    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminUserController(AppUserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public record CreateUserRequest(
            @NotBlank String fullName,
            @NotBlank @Email String email,
            @NotBlank @Size(min = 6) String password,
            @NotNull Role role,
            String title,
            String permissionsCsv
    ) {}

    public record UpdateStatusRequest(boolean active) {}

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Map<String, Object>> listUsers() {
        return userRepository.findAll().stream().map(this::toSafeUserDto).toList();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public Map<String, Object> createUser(@Valid @RequestBody CreateUserRequest req) {
        if (userRepository.existsByEmailIgnoreCase(req.email().trim())) {
            throw new ApiException(HttpStatus.CONFLICT, "User already exists with email: " + req.email());
        }
        AppUser user = new AppUser();
        user.setId(MoneyUtils.nextId("USR"));
        user.setFullName(req.fullName().trim());
        user.setEmail(req.email().trim().toLowerCase());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(req.role());
        user.setTitle(req.title() != null ? req.title().trim() : req.role().name());
        user.setPermissionsCsv(req.permissionsCsv());
        user.setActive(true);
        return toSafeUserDto(userRepository.save(user));
    }

    @PatchMapping("/{userId}/status")
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public Map<String, Object> updateStatus(@PathVariable String userId,
                                            @RequestBody UpdateStatusRequest req) {
        AppUser user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found: " + userId));
        user.setActive(req.active());
        return toSafeUserDto(userRepository.save(user));
    }

    private Map<String, Object> toSafeUserDto(AppUser u) {
        Map<String, Object> m = new LinkedHashMap<>();
        m.put("id", u.getId());
        m.put("fullName", u.getFullName());
        m.put("email", u.getEmail());
        m.put("role", u.getRole().name());
        m.put("title", u.getTitle());
        m.put("permissionsCsv", u.getPermissionsCsv());
        m.put("active", u.isActive());
        m.put("createdAt", u.getCreatedAt());
        return m;
    }
}
