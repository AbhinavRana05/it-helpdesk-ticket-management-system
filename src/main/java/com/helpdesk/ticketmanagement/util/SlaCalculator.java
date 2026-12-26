package com.helpdesk.ticketmanagement.util;

import com.helpdesk.ticketmanagement.enums.TicketPriority;
import java.time.LocalDateTime;
import com.helpdesk.ticketmanagement.enums.SlaStatus;
import com.helpdesk.ticketmanagement.enums.TicketStatus;
import com.helpdesk.ticketmanagement.entity.Ticket;


public class SlaCalculator {

    public static LocalDateTime calculateDueDate(
            TicketPriority priority,
            LocalDateTime createdAt) {

        switch (priority) {

            case CRITICAL:
                return createdAt.plusHours(2);

            case HIGH:
                return createdAt.plusHours(8);

            case MEDIUM:
                return createdAt.plusHours(24);

            case LOW:
                return createdAt.plusHours(48);

            default:
                throw new IllegalArgumentException(
                        "Invalid ticket priority");
        }
    }

    public static SlaStatus calculateSlaStatus(Ticket ticket) {

        if (ticket.getStatus() == TicketStatus.RESOLVED ||
                ticket.getStatus() == TicketStatus.CLOSED) {

            return SlaStatus.COMPLETED;
        }
        if (ticket.getSlaDueAt() == null) {
            throw new IllegalStateException(
                    "SLA deadline is missing for this ticket");
        }

        if (ticket.getSlaDueAt().isBefore(LocalDateTime.now())) {

            return SlaStatus.BREACHED;
        }

        return SlaStatus.ON_TRACK;
    }


}