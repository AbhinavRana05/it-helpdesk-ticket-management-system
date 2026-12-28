package com.helpdesk.ticketmanagement.repository;

import com.helpdesk.ticketmanagement.entity.Agent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface AgentRepository extends JpaRepository<Agent, Long> {

    boolean existsByIdAndEmailIgnoreCase(Long id, String email);

    Optional<Agent> findByEmailIgnoreCase(String email);
}