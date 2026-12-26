package com.helpdesk.ticketmanagement.controller;

import com.helpdesk.ticketmanagement.entity.Ticket;
import com.helpdesk.ticketmanagement.service.TicketService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import com.helpdesk.ticketmanagement.enums.TicketPriority;
import com.helpdesk.ticketmanagement.enums.TicketStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import com.helpdesk.ticketmanagement.enums.SlaStatus;
import com.helpdesk.ticketmanagement.dto.DashboardStats;
import com.helpdesk.ticketmanagement.dto.AgentTicketStats;
import com.helpdesk.ticketmanagement.dto.PriorityTicketStats;
import com.helpdesk.ticketmanagement.dto.DepartmentTicketStats;
import com.helpdesk.ticketmanagement.entity.TicketHistory;
import com.helpdesk.ticketmanagement.service.TicketHistoryService;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "http://localhost:5173")
public class TicketController {

    private final TicketService ticketService;

    private final TicketHistoryService ticketHistoryService;

    public TicketController(
            TicketService ticketService,
            TicketHistoryService ticketHistoryService) {

        this.ticketService = ticketService;
        this.ticketHistoryService = ticketHistoryService;
    }


    @PostMapping
    public ResponseEntity<Ticket> createTicket(
            @Valid @RequestBody Ticket ticket) {

        Ticket createdTicket = ticketService.createTicket(ticket);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(createdTicket);
    }


    @GetMapping
    public List<Ticket> getAllTickets() {
        return ticketService.getAllTickets();
    }



    @GetMapping("/{id:\\d+}")
    public Ticket getTicketById(@PathVariable Long id) {
        return ticketService.getTicketById(id);
    }



    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTicket(@PathVariable Long id) {

        ticketService.deleteTicket(id);

        return ResponseEntity.noContent().build();
    }



    @PutMapping("/{ticketId}/assign/{agentId}")
    public ResponseEntity<Ticket> assignTicketToAgent(
            @PathVariable Long ticketId,
            @PathVariable Long agentId) {

        Ticket assignedTicket =
                ticketService.assignTicketToAgent(ticketId, agentId);

        return ResponseEntity.ok(assignedTicket);
    }

    @PutMapping("/{id}")
    public Ticket updateTicket(
            @PathVariable Long id,
            @Valid @RequestBody Ticket ticket) {

        return ticketService.updateTicket(id, ticket);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Ticket> updateTicketStatus(
            @PathVariable Long id,
            @RequestParam TicketStatus status) {

        Ticket updatedTicket =
                ticketService.updateTicketStatus(id, status);

        return ResponseEntity.ok(updatedTicket);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Ticket>> getTicketsByStatus(
            @PathVariable TicketStatus status) {

        List<Ticket> tickets =
                ticketService.getTicketsByStatus(status);

        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/agent/{agentId}")
    public ResponseEntity<List<Ticket>> getTicketsByAgentId(
            @PathVariable Long agentId) {

        return ResponseEntity.ok(
                ticketService.getTicketsByAgentId(agentId)
        );
    }


    @GetMapping("/priority/{priority}")
    public ResponseEntity<List<Ticket>> getTicketsByPriority(
            @PathVariable TicketPriority priority) {

        List<Ticket> tickets =
                ticketService.getTicketsByPriority(priority);

        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/search")
    public ResponseEntity<List<Ticket>> searchTicketsByTitle(
            @RequestParam String title) {

        List<Ticket> tickets =
                ticketService.searchTicketsByTitle(title);

        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/filter")
    public ResponseEntity<List<Ticket>> filterTickets(
            @RequestParam String title,
            @RequestParam TicketStatus status,
            @RequestParam TicketPriority priority) {

        List<Ticket> tickets =
                ticketService.filterTickets(title, status, priority);

        return ResponseEntity.ok(tickets);
    }

    @GetMapping("/page")
    public ResponseEntity<Page<Ticket>> getTicketsWithPagination(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "5") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "desc") String direction) {

        if (page < 0) {
            throw new IllegalArgumentException("Page number cannot be negative");
        }

        if (size <= 0 || size > 100) {
            throw new IllegalArgumentException(
                    "Page size must be between 1 and 100");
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

    @GetMapping("/sla/breached")
    public ResponseEntity<List<Ticket>> getBreachedTickets() {

        return ResponseEntity.ok(ticketService.getBreachedTickets());
    }

    @GetMapping("/{id}/sla-status")
    public ResponseEntity<SlaStatus> getSlaStatus(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                ticketService.getSlaStatus(id)
        );
    }

    @GetMapping("/sla-status/{slaStatus}")
    public ResponseEntity<List<Ticket>> getTicketsBySlaStatus(
            @PathVariable SlaStatus slaStatus) {

        return ResponseEntity.ok(
                ticketService.getTicketsBySlaStatus(slaStatus)
        );
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboardStats() {

        return ResponseEntity.ok(
                ticketService.getDashboardStats()
        );
    }

    @GetMapping("/dashboard/agents")
    public ResponseEntity<List<AgentTicketStats>> getAgentTicketStats() {

        return ResponseEntity.ok(
                ticketService.getAgentTicketStats()
        );
    }

    @GetMapping("/dashboard/priorities")
    public ResponseEntity<List<PriorityTicketStats>> getPriorityTicketStats() {

        return ResponseEntity.ok(
                ticketService.getPriorityTicketStats()
        );
    }

    @GetMapping("/dashboard/departments")
    public ResponseEntity<List<DepartmentTicketStats>> getDepartmentTicketStats() {

        return ResponseEntity.ok(
                ticketService.getDepartmentTicketStats()
        );
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<List<TicketHistory>> getTicketHistory(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                ticketHistoryService.getTicketHistory(id)
        );
    }
}
