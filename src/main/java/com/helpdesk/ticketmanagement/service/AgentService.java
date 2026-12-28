
package com.helpdesk.ticketmanagement.service;

import com.helpdesk.ticketmanagement.entity.Agent;
import com.helpdesk.ticketmanagement.repository.AgentRepository;
import org.springframework.stereotype.Service;
import com.helpdesk.ticketmanagement.exception.AgentNotFoundException;
import java.util.List;
import com.helpdesk.ticketmanagement.repository.TicketRepository;
import com.helpdesk.ticketmanagement.entity.Ticket;


@Service
public class AgentService {

    private final AgentRepository agentRepository;

    private final TicketRepository ticketRepository;

    public AgentService(
            AgentRepository agentRepository,
            TicketRepository ticketRepository) {

        this.agentRepository = agentRepository;
        this.ticketRepository = ticketRepository;
    }

    // Create a new agent
    public Agent createAgent(Agent agent) {
        return agentRepository.save(agent);
    }

    // Get all agents
    public List<Agent> getAllAgents() {
        return agentRepository.findAll();
    }

    // Get agent by ID

    public Agent getAgentById(Long id) {
        return agentRepository.findById(id)
                .orElseThrow(() -> new AgentNotFoundException(id));
    }


    // Update an existing agent
    public Agent updateAgent(Long id, Agent updatedAgent) {

        Agent existingAgent = agentRepository.findById(id)
                .orElseThrow(() -> new AgentNotFoundException(id));

        existingAgent.setName(updatedAgent.getName());
        existingAgent.setEmail(updatedAgent.getEmail());
        existingAgent.setDepartment(updatedAgent.getDepartment());

        return agentRepository.save(existingAgent);
    }

    // Delete an agent
    public void deleteAgent(Long id) {

        Agent agent = agentRepository.findById(id)
                .orElseThrow(() -> new AgentNotFoundException(id));

        agentRepository.delete(agent);
    }

    public List<Ticket> getTicketsByAgentId(Long agentId) {

        if (!agentRepository.existsById(agentId)) {
            throw new AgentNotFoundException(agentId);
        }

        return  ticketRepository.findByAgent_IdAndDeletedFalse(agentId);
    }

    public Agent getAgentByEmail(String email) {

        return agentRepository.findByEmailIgnoreCase(email.trim())
                .orElseThrow(() ->
                        new IllegalStateException("Agent profile not found")
                );
    }

}
