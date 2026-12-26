package com.helpdesk.ticketmanagement.service;

import com.helpdesk.ticketmanagement.entity.Ticket;
import com.helpdesk.ticketmanagement.entity.TicketHistory;
import com.helpdesk.ticketmanagement.repository.TicketHistoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TicketHistoryService {

    private final TicketHistoryRepository ticketHistoryRepository;

    public TicketHistoryService(
            TicketHistoryRepository ticketHistoryRepository) {
        this.ticketHistoryRepository = ticketHistoryRepository;
    }

    public void logActivity(Ticket ticket, String action, String details) {

        TicketHistory history = new TicketHistory();

        history.setTicket(ticket);
        history.setAction(action);
        history.setDetails(details);

        ticketHistoryRepository.save(history);
    }

    public List<TicketHistory> getTicketHistory(Long ticketId) {
        return ticketHistoryRepository
                .findByTicket_IdOrderByCreatedAtDesc(ticketId);
    }
}