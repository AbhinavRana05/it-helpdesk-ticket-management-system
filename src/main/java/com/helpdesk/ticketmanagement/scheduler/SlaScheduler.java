
package com.helpdesk.ticketmanagement.scheduler;

import com.helpdesk.ticketmanagement.service.TicketService;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@ConditionalOnProperty(
        prefix = "app.sla.scheduler",
        name = "enabled",
        havingValue = "true",
        matchIfMissing = true
)
public class SlaScheduler {

    private final TicketService ticketService;

    public SlaScheduler(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    @Scheduled(fixedRate = 60000)
    public void checkSlaBreaches() {

        System.out.println("Refreshing SLA statuses...");

        ticketService.refreshSlaStatuses();

        System.out.println("Checking SLA breaches...");

        ticketService.getBreachedTickets()
                .forEach(ticket ->
                        System.out.println(
                                "SLA Breached: Ticket ID = "
                                        + ticket.getId()
                                        + ", Title = "
                                        + ticket.getTitle()
                        )
                );
    }
}