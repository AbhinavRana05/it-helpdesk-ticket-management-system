
package com.helpdesk.ticketmanagement.config;

import com.helpdesk.ticketmanagement.entity.AppUser;
import com.helpdesk.ticketmanagement.enums.UserRole;
import com.helpdesk.ticketmanagement.repository.AppUserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Component
@ConditionalOnProperty(
        name = "app.admin.bootstrap.enabled",
        havingValue = "true"
)
public class AdminUserInitializer implements ApplicationRunner {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.name}")
    private String adminName;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    public AdminUserInitializer(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) {

        String email = adminEmail.trim().toLowerCase(Locale.ROOT);

        if (adminName.isBlank() || email.isBlank()) {
            throw new IllegalStateException(
                    "Admin name and email must not be empty"
            );
        }

        int passwordLength =
                adminPassword.getBytes(StandardCharsets.UTF_8).length;

        if (passwordLength < 12 || passwordLength > 72) {
            throw new IllegalStateException(
                    "Admin password must be between 12 and 72 bytes"
            );
        }

        if (appUserRepository.existsByEmail(email)) {
            System.out.println("Admin account already exists.");
            return;
        }

        AppUser admin = new AppUser();

        admin.setName(adminName.trim());
        admin.setEmail(email);
        admin.setPassword(passwordEncoder.encode(adminPassword));
        admin.setRole(UserRole.ADMIN);
        admin.setEnabled(true);

        appUserRepository.save(admin);

        System.out.println("Initial administrator account created.");
    }
}
