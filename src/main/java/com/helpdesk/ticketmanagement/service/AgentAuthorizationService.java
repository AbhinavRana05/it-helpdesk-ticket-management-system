
package com.helpdesk.ticketmanagement.service;

import com.helpdesk.ticketmanagement.repository.AgentRepository;
import com.helpdesk.ticketmanagement.repository.TicketRepository;

import org.springframework.stereotype.Service;

@Service("agentAuthorizationService")
public class AgentAuthorizationService {

    private final AgentRepository agentRepository;
    private final TicketRepository ticketRepository;

    public AgentAuthorizationService(
            AgentRepository agentRepository,
            TicketRepository ticketRepository
    ) {
        this.agentRepository = agentRepository;
        this.ticketRepository = ticketRepository;
    }

    public boolean isOwnAgentProfile(Long agentId, String email) {

        if (agentId == null || email == null || email.isBlank()) {
            return false;
        }

        return agentRepository.existsByIdAndEmailIgnoreCase(
                agentId,
                email.trim()
        );
    }

    public boolean isAssignedToTicket(Long ticketId, String email) {

        if (ticketId == null || email == null || email.isBlank()) {
            return false;
        }

        return ticketRepository
                .existsByIdAndAgent_EmailIgnoreCaseAndDeletedFalse(
                        ticketId,
                        email.trim()
                );
    }
}