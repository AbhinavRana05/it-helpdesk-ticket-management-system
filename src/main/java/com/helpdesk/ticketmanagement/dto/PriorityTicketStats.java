package com.helpdesk.ticketmanagement.dto;

import com.helpdesk.ticketmanagement.enums.TicketPriority;

public class PriorityTicketStats {

    private TicketPriority priority;
    private long totalTickets;

    public PriorityTicketStats(
            TicketPriority priority,
            long totalTickets) {

        this.priority = priority;
        this.totalTickets = totalTickets;
    }

    public TicketPriority getPriority() {
        return priority;
    }

    public long getTotalTickets() {
        return totalTickets;
    }
}