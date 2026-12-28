
package com.helpdesk.ticketmanagement.controller;

import com.helpdesk.ticketmanagement.entity.Agent;
import com.helpdesk.ticketmanagement.service.AgentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.helpdesk.ticketmanagement.entity.Ticket;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.parameters.P;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/agents")
public class AgentController {

    private final AgentService agentService;

    public AgentController(AgentService agentService) {
        this.agentService = agentService;
    }

    // Create a new agent - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<Agent> createAgent(
            @Valid @RequestBody Agent agent) {

        Agent createdAgent = agentService.createAgent(agent);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdAgent);
    }

    // Get all agents - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public List<Agent> getAllAgents() {
        return agentService.getAllAgents();
    }

    // Get agent by ID - ADMIN or own profile
    @PreAuthorize("hasRole('ADMIN') or @agentAuthorizationService.isOwnAgentProfile(#id, authentication.name)")
    @GetMapping("/{id}")
    public Agent getAgentById(@P("id") @PathVariable Long id){
        return agentService.getAgentById(id);
    }

    // Update an agent - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public Agent updateAgent(
            @PathVariable Long id,
            @Valid @RequestBody Agent agent) {

        return agentService.updateAgent(id, agent);
    }

    // Delete an agent - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAgent(@PathVariable Long id) {

        agentService.deleteAgent(id);

        return ResponseEntity.noContent().build();
    }

    // Get agent tickets - ADMIN or own profile
    @PreAuthorize("hasRole('ADMIN') or @agentAuthorizationService.isOwnAgentProfile(#agentId, authentication.name)")
    @GetMapping("/{agentId}/tickets")
    public ResponseEntity<List<Ticket>> getTicketsByAgentId(
            @P("agentId") @PathVariable Long agentId){

        List<Ticket> tickets =
                agentService.getTicketsByAgentId(agentId);

        return ResponseEntity.ok(tickets);
    }

    // Get currently logged-in agent's profile
    @PreAuthorize("hasRole('AGENT')")
    @GetMapping("/me")
    public Agent getCurrentAgent(Authentication authentication) {

        return agentService.getAgentByEmail(
                authentication.getName()
        );
    }
}
