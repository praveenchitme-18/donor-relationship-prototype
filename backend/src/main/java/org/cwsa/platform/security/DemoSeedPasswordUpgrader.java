package org.cwsa.platform.security;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Replaces seeded placeholder markers ('SEED_DEFAULT_CWSA2026') with real BCrypt hashes on startup.
 */
@Component
public class DemoSeedPasswordUpgrader implements ApplicationRunner {

    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DemoSeedPasswordUpgrader(AppUserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        List<AppUser> users = userRepository.findAll();
        for (AppUser user : users) {
            if ("SEED_DEFAULT_CWSA2026".equals(user.getPasswordHash())) {
                user.setPasswordHash(passwordEncoder.encode("cwsa2026"));
                userRepository.save(user);
            }
        }
    }
}
