
package com.helpdesk.ticketmanagement.exception;

public class AgentNotFoundException extends RuntimeException {

    public AgentNotFoundException(Long id) {
        super("Agent not found with ID: " + id);
    }
}
