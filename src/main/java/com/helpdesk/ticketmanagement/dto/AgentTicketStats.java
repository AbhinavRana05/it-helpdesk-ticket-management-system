package com.helpdesk.ticketmanagement.dto;

import com.helpdesk.ticketmanagement.dto.AgentTicketStats;


public class AgentTicketStats {

    private Long agentId;
    private String agentName;
    private long totalTickets;

    public AgentTicketStats(
            Long agentId,
            String agentName,
            long totalTickets) {

        this.agentId = agentId;
        this.agentName = agentName;
        this.totalTickets = totalTickets;
    }

    public Long getAgentId() {
        return agentId;
    }

    public String getAgentName() {
        return agentName;
    }

    public long getTotalTickets() {
        return totalTickets;
    }
}