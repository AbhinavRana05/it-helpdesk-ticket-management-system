
package com.helpdesk.ticketmanagement.repository;

import com.helpdesk.ticketmanagement.entity.Agent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AgentRepository extends JpaRepository<Agent, Long> {

    boolean existsByIdAndEmailIgnoreCase(Long id, String email);


}
