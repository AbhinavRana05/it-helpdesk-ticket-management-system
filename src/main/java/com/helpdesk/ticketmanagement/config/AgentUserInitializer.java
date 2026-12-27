
package com.helpdesk.ticketmanagement.config;

import com.helpdesk.ticketmanagement.entity.Agent;
import com.helpdesk.ticketmanagement.entity.AppUser;
import com.helpdesk.ticketmanagement.enums.UserRole;
import com.helpdesk.ticketmanagement.repository.AgentRepository;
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
        name = "app.agent.bootstrap.enabled",
        havingValue = "true"
)
public class AgentUserInitializer implements ApplicationRunner {

    private final AgentRepository agentRepository;
    private final AppUserRepository appUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.agent.id}")
    private Long agentId;

    @Value("${app.agent.email}")
    private String agentEmail;

    @Value("${app.agent.password}")
    private String agentPassword;

    public AgentUserInitializer(
            AgentRepository agentRepository,
            AppUserRepository appUserRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.agentRepository = agentRepository;
        this.appUserRepository = appUserRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) {

        String email = agentEmail.trim().toLowerCase(Locale.ROOT);

        Agent agent = agentRepository.findById(agentId)
                .orElseThrow(() ->
                        new IllegalStateException(
                                "Agent not found with ID: " + agentId
                        )
                );

        if (!agent.getEmail().equalsIgnoreCase(email)) {
            throw new IllegalStateException(
                    "Agent ID and email do not match"
            );
        }

        if (!appUserRepository.existsByEmail(email)) {

            int passwordLength =
                    agentPassword.getBytes(StandardCharsets.UTF_8).length;

            if (passwordLength < 12 || passwordLength > 72) {
                throw new IllegalStateException(
                        "Agent password must be between 12 and 72 bytes"
                );
            }

            AppUser agentUser = new AppUser();

            agentUser.setName(agent.getName());
            agentUser.setEmail(email);
            agentUser.setPassword(
                    passwordEncoder.encode(agentPassword)
            );
            agentUser.setRole(UserRole.AGENT);
            agentUser.setEnabled(true);

            appUserRepository.save(agentUser);

            System.out.println("Agent login account created.");

        } else {

            AppUser existingUser = appUserRepository
                    .findByEmail(email)
                    .orElseThrow();

            if (existingUser.getRole() != UserRole.AGENT) {
                throw new IllegalStateException(
                        "Email already belongs to a different user role"
                );
            }

            System.out.println("Agent login account already exists.");
        }
    }
}
