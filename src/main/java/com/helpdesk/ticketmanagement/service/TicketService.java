package com.helpdesk.ticketmanagement.service;

import com.helpdesk.ticketmanagement.dto.AgentTicketStats;
import com.helpdesk.ticketmanagement.entity.Agent;
import com.helpdesk.ticketmanagement.exception.AgentNotFoundException;
import com.helpdesk.ticketmanagement.exception.TicketNotFoundException;
import com.helpdesk.ticketmanagement.entity.Ticket;
import com.helpdesk.ticketmanagement.repository.TicketRepository;
import org.springframework.stereotype.Service;
import com.helpdesk.ticketmanagement.repository.AgentRepository;
import java.util.List;
import com.helpdesk.ticketmanagement.enums.TicketStatus;
import com.helpdesk.ticketmanagement.enums.TicketPriority;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import com.helpdesk.ticketmanagement.util.SlaCalculator;
import java.time.LocalDateTime;
import com.helpdesk.ticketmanagement.enums.SlaStatus;
import com.helpdesk.ticketmanagement.dto.DashboardStats;
import com.helpdesk.ticketmanagement.dto.PriorityTicketStats;
import com.helpdesk.ticketmanagement.dto.DepartmentTicketStats;
import com.helpdesk.ticketmanagement.service.TicketHistoryService;
import org.springframework.scheduling.annotation.Scheduled;


@Service
public class TicketService {

    private final AgentRepository agentRepository;

    private final TicketRepository ticketRepository;

    private final TicketHistoryService ticketHistoryService;



    // Create a new ticket
    public Ticket createTicket(Ticket ticket) {

        LocalDateTime currentTime = LocalDateTime.now();

        LocalDateTime dueDate = SlaCalculator.calculateDueDate(
                ticket.getPriority(),
                currentTime
        );

        ticket.setSlaDueAt(dueDate);
        ticket.setDeleted(false);

        Ticket savedTicket = ticketRepository.save(ticket);

        ticketHistoryService.logActivity(
                savedTicket,
                "CREATED",
                "Ticket was created"
        );

        return savedTicket;
    }

    // Get all tickets
    public List<Ticket> getAllTickets() {
        return ticketRepository.findByDeletedFalse();
    }

    // Get ticket by ID

    public Ticket getTicketById(Long id) {
        return ticketRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new TicketNotFoundException(id));
    }


    // Delete ticket
    public void deleteTicket(Long id) {

        Ticket ticket = ticketRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new TicketNotFoundException(id));

        ticket.setDeleted(true);

        Ticket savedTicket = ticketRepository.save(ticket);

        ticketHistoryService.logActivity(
                savedTicket,
                "DELETED",
                "Ticket was soft deleted"
        );
    }


    // Update an existing ticket

    public Ticket updateTicket(Long id, Ticket updatedTicket) {

        Ticket existingTicket = ticketRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new TicketNotFoundException(id));

        existingTicket.setTitle(updatedTicket.getTitle());
        existingTicket.setDescription(updatedTicket.getDescription());
        existingTicket.setStatus(updatedTicket.getStatus());
        existingTicket.setPriority(updatedTicket.getPriority());

        Ticket savedTicket = ticketRepository.save(existingTicket);

        ticketHistoryService.logActivity(
                savedTicket,
                "UPDATED",
                "Ticket details were updated"
        );

        return savedTicket;
    }



    public Ticket assignTicketToAgent(Long ticketId, Long agentId) {

        Ticket existingTicket = ticketRepository.findByIdAndDeletedFalse(ticketId)
                .orElseThrow(() -> new TicketNotFoundException(ticketId));

        Agent agent = agentRepository.findById(agentId)
                .orElseThrow(() -> new AgentNotFoundException(agentId));

        existingTicket.setAgent(agent);

        Ticket updatedTicket = ticketRepository.save(existingTicket);

        ticketHistoryService.logActivity(
                updatedTicket,
                "ASSIGNED",
                "Ticket assigned to " + agent.getName()
        );

        return updatedTicket;
    }


    public List<Ticket> getTicketsByAgentId(Long agentId) {

        if (!agentRepository.existsById(agentId)) {
            throw new AgentNotFoundException(agentId);
        }

        return ticketRepository.findByAgent_IdAndDeletedFalse(agentId);
    }

    public Ticket updateTicketStatus(Long ticketId, TicketStatus status) {

        Ticket ticket = ticketRepository.findByIdAndDeletedFalse(ticketId)
                .orElseThrow(() -> new TicketNotFoundException(ticketId));

        TicketStatus oldStatus = ticket.getStatus();

        ticket.setStatus(status);

        Ticket updatedTicket = ticketRepository.save(ticket);

        ticketHistoryService.logActivity(
                updatedTicket,
                "STATUS_CHANGED",
                "Status changed from " + oldStatus + " to " + status
        );

        return updatedTicket;
    }



    public List<Ticket> getTicketsByPriority(TicketPriority priority) {
        return ticketRepository.findByPriorityAndDeletedFalse(priority);
    }

    public List<Ticket> searchTicketsByTitle(String title) {
        return ticketRepository.findByTitleContainingIgnoreCaseAndDeletedFalse(title);
    }

    public List<Ticket> filterTickets(
            String title,
            TicketStatus status,
            TicketPriority priority) {

        return ticketRepository
                .findByTitleContainingIgnoreCaseAndStatusAndPriorityAndDeletedFalse(
                        title, status, priority);
    }

    public Page<Ticket> getAllTickets(Pageable pageable) {
        return ticketRepository.findByDeletedFalse(pageable);
    }

    public List<Ticket> getBreachedTickets() {

        return ticketRepository.findBySlaDueAtBeforeAndStatusNotInAndDeletedFalse(
                LocalDateTime.now(),
                List.of(TicketStatus.RESOLVED, TicketStatus.CLOSED)
        );
    }

    public SlaStatus getSlaStatus(Long ticketId) {

        Ticket ticket = getTicketById(ticketId);

        return SlaCalculator.calculateSlaStatus(ticket);
    }

    public List<Ticket> getTicketsBySlaStatus(SlaStatus slaStatus) {
        return ticketRepository.findBySlaStatusAndDeletedFalse(slaStatus);
    }

    public List<Ticket> getTicketsByStatus(TicketStatus status) {
        return ticketRepository.findByStatusAndDeletedFalse(status);
    }

    @Scheduled(fixedRate = 60000)
    public void refreshSlaStatuses() {

        List<Ticket> tickets = ticketRepository.findByDeletedFalse();

        for (Ticket ticket : tickets) {

            if (ticket.getSlaDueAt() != null ||
                    ticket.getStatus() == TicketStatus.RESOLVED ||
                    ticket.getStatus() == TicketStatus.CLOSED) {

                SlaStatus slaStatus =
                        SlaCalculator.calculateSlaStatus(ticket);

                ticket.setSlaStatus(slaStatus);
            }
        }

        ticketRepository.saveAll(tickets);
    }


    public DashboardStats getDashboardStats() {

        long totalTickets = ticketRepository.countByDeletedFalse();

        long openTickets =
                ticketRepository.countByStatusAndDeletedFalse(TicketStatus.OPEN);

        long inProgressTickets =
                ticketRepository.countByStatusAndDeletedFalse(TicketStatus.IN_PROGRESS);

        long resolvedTickets =
                ticketRepository.countByStatusAndDeletedFalse(TicketStatus.RESOLVED);

        long closedTickets =
                ticketRepository.countByStatusAndDeletedFalse(TicketStatus.CLOSED);

        long breachedTickets =
                ticketRepository.countBySlaStatusAndDeletedFalse(SlaStatus.BREACHED);

        long activeTickets = ticketRepository.countByStatusInAndDeletedFalse(
                List.of(TicketStatus.OPEN, TicketStatus.IN_PROGRESS)
        );

        double resolutionPercentage = 0.0;

        if (totalTickets > 0) {
            resolutionPercentage =
                    ((double) (resolvedTickets + closedTickets) / totalTickets) * 100;
        }

        return new DashboardStats(
                totalTickets,
                openTickets,
                inProgressTickets,
                resolvedTickets,
                closedTickets,
                breachedTickets,
                activeTickets,
                resolutionPercentage
        );
    }



    public List<AgentTicketStats> getAgentTicketStats() {

        List<Agent> agents = agentRepository.findAll();

        List<AgentTicketStats> stats = new java.util.ArrayList<>();

        for (Agent agent : agents) {

            long totalTickets =
                    ticketRepository.countByAgent_IdAndDeletedFalse(agent.getId());

            stats.add(new AgentTicketStats(
                    agent.getId(),
                    agent.getName(),
                    totalTickets
            ));
        }

        return stats;
    }

    public List<PriorityTicketStats> getPriorityTicketStats() {

        List<PriorityTicketStats> stats = new java.util.ArrayList<>();

        for (TicketPriority priority : TicketPriority.values()) {

            long totalTickets =
                    ticketRepository.countByPriorityAndDeletedFalse(priority);

            stats.add(new PriorityTicketStats(
                    priority,
                    totalTickets
            ));
        }

        return stats;
    }

    public List<DepartmentTicketStats> getDepartmentTicketStats() {

        List<Agent> agents = agentRepository.findAll();

        List<DepartmentTicketStats> stats = new java.util.ArrayList<>();

        java.util.Set<String> departments = new java.util.HashSet<>();

        for (Agent agent : agents) {

            String department = agent.getDepartment();

            if (department != null && departments.add(department)) {

                long totalTickets =
                        ticketRepository.countByAgent_DepartmentAndDeletedFalse(department);

                stats.add(new DepartmentTicketStats(
                        department,
                        totalTickets
                ));
            }
        }

        return stats;
    }


    public TicketService(
            TicketRepository ticketRepository,
            AgentRepository agentRepository,
            TicketHistoryService ticketHistoryService) {

        this.ticketRepository = ticketRepository;
        this.agentRepository = agentRepository;
        this.ticketHistoryService = ticketHistoryService;
    }
}