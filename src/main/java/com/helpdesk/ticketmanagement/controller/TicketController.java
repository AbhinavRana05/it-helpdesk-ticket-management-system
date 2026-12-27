
package com.helpdesk.ticketmanagement.controller;

import com.helpdesk.ticketmanagement.entity.Ticket;
import com.helpdesk.ticketmanagement.service.TicketService;
import com.helpdesk.ticketmanagement.entity.TicketHistory;
import com.helpdesk.ticketmanagement.service.TicketHistoryService;

import com.helpdesk.ticketmanagement.dto.DashboardStats;
import com.helpdesk.ticketmanagement.dto.AgentTicketStats;
import com.helpdesk.ticketmanagement.dto.PriorityTicketStats;
import com.helpdesk.ticketmanagement.dto.DepartmentTicketStats;

import com.helpdesk.ticketmanagement.enums.TicketPriority;
import com.helpdesk.ticketmanagement.enums.TicketStatus;
import com.helpdesk.ticketmanagement.enums.SlaStatus;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.parameters.P;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    private final TicketHistoryService ticketHistoryService;

    public TicketController(
            TicketService ticketService,
            TicketHistoryService ticketHistoryService) {

        this.ticketService = ticketService;
        this.ticketHistoryService = ticketHistoryService;
    }

    // Create a new ticket - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<Ticket> createTicket(
            @Valid @RequestBody Ticket ticket) {

        Ticket createdTicket = ticketService.createTicket(ticket);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdTicket);
    }

    // Get all tickets - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping
    public List<Ticket> getAllTickets() {
        return ticketService.getAllTickets();
    }

    // Get ticket by ID - ADMIN or assigned AGENT
    @PreAuthorize("hasRole('ADMIN') or @agentAuthorizationService.isAssignedToTicket(#id, authentication.name)")
    @GetMapping("/{id:\\d+}")
    public Ticket getTicketById(@P("id") @PathVariable Long id) {
        return ticketService.getTicketById(id);
    }

    // Delete ticket - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(
            @PathVariable Long id) {

        ticketService.deleteTicket(id);

        return ResponseEntity.noContent().build();
    }

    // Assign ticket to agent - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{ticketId}/assign/{agentId}")
    public ResponseEntity<Ticket> assignTicketToAgent(
            @PathVariable Long ticketId,
            @PathVariable Long agentId) {

        Ticket assignedTicket =
                ticketService.assignTicketToAgent(ticketId, agentId);

        return ResponseEntity.ok(assignedTicket);
    }

    // Update ticket details - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public Ticket updateTicket(
            @PathVariable Long id,
            @Valid @RequestBody Ticket ticket) {

        return ticketService.updateTicket(id, ticket);
    }

    // Update ticket status - ADMIN or assigned AGENT
    @PreAuthorize("hasRole('ADMIN') or @agentAuthorizationService.isAssignedToTicket(#id, authentication.name)")
    @PutMapping("/{id}/status")
    public ResponseEntity<Ticket> updateTicketStatus(
            @P("id") @PathVariable Long id,
            @RequestParam TicketStatus status) {

        Ticket updatedTicket =
                ticketService.updateTicketStatus(id, status);

        return ResponseEntity.ok(updatedTicket);
    }

    // Get tickets by status - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Ticket>> getTicketsByStatus(
            @PathVariable TicketStatus status) {

        List<Ticket> tickets =
                ticketService.getTicketsByStatus(status);

        return ResponseEntity.ok(tickets);
    }

    // Get tickets by agent ID - ADMIN or own agent profile
    @PreAuthorize("hasRole('ADMIN') or @agentAuthorizationService.isOwnAgentProfile(#agentId, authentication.name)")
    @GetMapping("/agent/{agentId}")
    public ResponseEntity<List<Ticket>> getTicketsByAgentId(
            @P("agentId") @PathVariable Long agentId) {

        return ResponseEntity.ok(
                ticketService.getTicketsByAgentId(agentId)
        );
    }

    // Get tickets by priority - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/priority/{priority}")
    public ResponseEntity<List<Ticket>> getTicketsByPriority(
            @PathVariable TicketPriority priority) {

        List<Ticket> tickets =
                ticketService.getTicketsByPriority(priority);

        return ResponseEntity.ok(tickets);
    }

    // Search tickets by title - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/search")
    public ResponseEntity<List<Ticket>> searchTicketsByTitle(
            @RequestParam String title) {

        List<Ticket> tickets =
                ticketService.searchTicketsByTitle(title);

        return ResponseEntity.ok(tickets);
    }

    // Filter tickets - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/filter")
    public ResponseEntity<List<Ticket>> filterTickets(
            @RequestParam String title,
            @RequestParam TicketStatus status,
            @RequestParam TicketPriority priority) {

        List<Ticket> tickets =
                ticketService.filterTickets(title, status, priority);

        return ResponseEntity.ok(tickets);
    }

    // Get tickets with pagination - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/page")
    public ResponseEntity<Page<Ticket>> getTicketsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {

        if (page < 0) {
            throw new IllegalArgumentException(
                    "Page number cannot be negative"
            );
        }

        if (size <= 0 || size > 100) {
            throw new IllegalArgumentException(
                    "Page size must be between 1 and 100"
            );
        }

        // Validate sorting field
        List<String> allowedSortFields = List.of(
                "id", "title", "status", "priority"
        );

        if (!allowedSortFields.contains(sortBy)) {
            throw new IllegalArgumentException(
                    "Invalid sorting field. Allowed fields: id, title, status, priority"
            );
        }

        // Validate sorting direction
        if (!direction.equalsIgnoreCase("asc")
                && !direction.equalsIgnoreCase("desc")) {

            throw new IllegalArgumentException(
                    "Invalid sorting direction. Use 'asc' or 'desc'"
            );
        }

        // Apply sorting
        Sort sort = direction.equalsIgnoreCase("asc")
                ? Sort.by(sortBy).ascending()
                : Sort.by(sortBy).descending();

        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Ticket> tickets = ticketService.getAllTickets(pageable);

        return ResponseEntity.ok(tickets);
    }

    // Get breached tickets - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/sla/breached")
    public ResponseEntity<List<Ticket>> getBreachedTickets() {

        return ResponseEntity.ok(ticketService.getBreachedTickets());
    }

    // Get individual ticket SLA status - ADMIN or assigned AGENT
    @PreAuthorize("hasRole('ADMIN') or @agentAuthorizationService.isAssignedToTicket(#id, authentication.name)")
    @GetMapping("/{id}/sla-status")
    public ResponseEntity<SlaStatus> getSlaStatus(
            @P("id") @PathVariable Long id) {

        return ResponseEntity.ok(
                ticketService.getSlaStatus(id)
        );
    }

    // Get tickets by SLA status - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/sla-status/{slaStatus}")
    public ResponseEntity<List<Ticket>> getTicketsBySlaStatus(
            @PathVariable SlaStatus slaStatus) {

        return ResponseEntity.ok(
                ticketService.getTicketsBySlaStatus(slaStatus)
        );
    }

    // Dashboard statistics - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboardStats() {

        return ResponseEntity.ok(
                ticketService.getDashboardStats()
        );
    }

    // Agent ticket analytics - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard/agents")
    public ResponseEntity<List<AgentTicketStats>> getAgentTicketStats() {

        return ResponseEntity.ok(
                ticketService.getAgentTicketStats()
        );
    }

    // Priority analytics - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard/priorities")
    public ResponseEntity<List<PriorityTicketStats>> getPriorityTicketStats() {

        return ResponseEntity.ok(
                ticketService.getPriorityTicketStats()
        );
    }

    // Department analytics - ADMIN only
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/dashboard/departments")
    public ResponseEntity<List<DepartmentTicketStats>> getDepartmentTicketStats() {

        return ResponseEntity.ok(
                ticketService.getDepartmentTicketStats()
        );
    }

    // Get ticket history - ADMIN or assigned AGENT
    @PreAuthorize("hasRole('ADMIN') or @agentAuthorizationService.isAssignedToTicket(#id, authentication.name)")
    @GetMapping("/{id}/history")
    public ResponseEntity<List<TicketHistory>> getTicketHistory(
            @P("id") @PathVariable Long id) {

        return ResponseEntity.ok(
                ticketHistoryService.getTicketHistory(id)
        );
    }
}
