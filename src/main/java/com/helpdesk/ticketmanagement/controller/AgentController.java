
package com.helpdesk.ticketmanagement.controller;

import com.helpdesk.ticketmanagement.entity.Agent;
import com.helpdesk.ticketmanagement.service.AgentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.helpdesk.ticketmanagement.entity.Ticket;
import com.helpdesk.ticketmanagement.exception.AgentNotFoundException;
import java.util.List;

//import java.util.List;

@RestController
@RequestMapping("/api/agents")
public class AgentController {

    private final AgentService agentService;

    public AgentController(AgentService agentService) {
        this.agentService = agentService;
    }

    // Create a new agent
    @PostMapping
    public ResponseEntity<Agent> createAgent(
            @Valid @RequestBody Agent agent) {

        Agent createdAgent = agentService.createAgent(agent);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(createdAgent);
    }

    // Get all agents
    @GetMapping
    public List<Agent> getAllAgents() {
        return agentService.getAllAgents();
    }

    // Get agent by ID
    @GetMapping("/{id}")
    public Agent getAgentById(@PathVariable Long id) {
        return agentService.getAgentById(id);
    }

    // Update an agent
    @PutMapping("/{id}")
    public Agent updateAgent(
            @PathVariable Long id,
            @Valid @RequestBody Agent agent) {

        return agentService.updateAgent(id, agent);
    }

    // Delete an agent
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAgent(@PathVariable Long id) {

        agentService.deleteAgent(id);

        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{agentId}/tickets")
    public ResponseEntity<List<Ticket>> getTicketsByAgentId(
            @PathVariable Long agentId) {

        List<Ticket> tickets =
                agentService.getTicketsByAgentId(agentId);

        return ResponseEntity.ok(tickets);
    }
}
