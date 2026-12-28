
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
        name = "app.admin.password-reset.enabled",
        havingValue = "true"
)
public class AdminPasswordResetInitializer
        implements ApplicationRunner {

    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    public AdminPasswordResetInitializer(
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) {

        String email = adminEmail.trim().toLowerCase(Locale.ROOT);

        int passwordLength =
                adminPassword.getBytes(StandardCharsets.UTF_8).length;

        if (passwordLength < 12 || passwordLength > 72) {
            throw new IllegalStateException(
                    "Password must be between 12 and 72 bytes"
            );
        }

        AppUser admin = appUserRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalStateException(
                                "Administrator account not found. Reset cancelled."
                        )
                );

        if (admin.getRole() != UserRole.ADMIN) {
            throw new IllegalStateException(
                    "The specified account is not an ADMIN account"
            );
        }

        admin.setPassword(passwordEncoder.encode(adminPassword));

        appUserRepository.save(admin);

        System.out.println(
                "Administrator password reset successfully."
        );
    }
}
