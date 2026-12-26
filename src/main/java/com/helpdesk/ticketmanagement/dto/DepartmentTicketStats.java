package com.helpdesk.ticketmanagement.dto;

public class DepartmentTicketStats {

    private String department;
    private long totalTickets;

    public DepartmentTicketStats(
            String department,
            long totalTickets) {

        this.department = department;
        this.totalTickets = totalTickets;
    }

    public String getDepartment() {
        return department;
    }

    public long getTotalTickets() {
        return totalTickets;
    }
}