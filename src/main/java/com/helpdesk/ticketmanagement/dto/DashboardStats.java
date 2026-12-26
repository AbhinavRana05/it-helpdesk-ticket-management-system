
package com.helpdesk.ticketmanagement.dto;

public class DashboardStats {

    private long totalTickets;
    private long openTickets;
    private long inProgressTickets;
    private long resolvedTickets;
    private long closedTickets;
    private long breachedTickets;
    private long activeTickets;
    private double resolutionPercentage;

    public DashboardStats(
            long totalTickets,
            long openTickets,
            long inProgressTickets,
            long resolvedTickets,
            long closedTickets,
            long breachedTickets,
            long activeTickets,
    double resolutionPercentage) {

        this.totalTickets = totalTickets;
        this.openTickets = openTickets;
        this.inProgressTickets = inProgressTickets;
        this.resolvedTickets = resolvedTickets;
        this.closedTickets = closedTickets;
        this.breachedTickets = breachedTickets;
        this.activeTickets = activeTickets;
        this.resolutionPercentage = resolutionPercentage;
    }

    public long getTotalTickets() {
        return totalTickets;
    }

    public long getOpenTickets() {
        return openTickets;
    }

    public long getInProgressTickets() {
        return inProgressTickets;
    }

    public long getResolvedTickets() {
        return resolvedTickets;
    }

    public long getClosedTickets() {
        return closedTickets;
    }

    public long getBreachedTickets() {
        return breachedTickets;
    }

    public long getActiveTickets() {
        return activeTickets;
    }

    public double getResolutionPercentage() {
        return resolutionPercentage;
    }
}
