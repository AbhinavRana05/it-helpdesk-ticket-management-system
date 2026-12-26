
import { useEffect, useState } from "react";
import { Users, Ticket, UserRound, Plus, Pencil,Trash2, Eye } from "lucide-react";
import EditAgentModal from "../components/EditAgentModal";
import CreateAgentModal from "../components/CreateAgentModal";
import api from "../services/api";
import "./Agents.css"
import AgentTicketsModal from "../components/AgentTicketsModal";



function Agents() {
    const [viewingAgent, setViewingAgent] = useState(null);
    const [editingAgent, setEditingAgent] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [agents, setAgents] = useState([]);
    const [ticketCounts, setTicketCounts] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const handleDeleteAgent = async (agent) => {
        const confirmed = window.confirm(
            `Are you sure you want to permanently delete ${agent.name}?`
        );

        if (!confirmed) return;

        try {
            // Check whether the agent has assigned tickets
            const response = await api.get(
                `/agents/${agent.id}/tickets`
            );

            if (response.data.length > 0) {
                alert(
                    "This agent has assigned tickets and cannot be deleted."
                );
                return;
            }

            await api.delete(`/agents/${agent.id}`);

            setAgents((currentAgents) =>
                currentAgents.filter(
                    (item) => item.id !== agent.id
                )
            );
        } catch (err) {
            console.error("Agent deletion error:", err);

            alert(
                "Unable to delete agent. The agent may have associated tickets."
            );
        }
    };



    useEffect(() => {
        const fetchAgents = async () => {
            try {
                const [agentsResponse, statsResponse] = await Promise.all([
                    api.get("/agents"),
                    api.get("/tickets/dashboard/agents").catch(() => ({
                        data: [],
                    })),
                ]);

                setAgents(agentsResponse.data);

                const counts = {};

                statsResponse.data.forEach((item) => {
                    counts[item.agentId] = item.totalTickets;
                });

                setTicketCounts(counts);
            } catch (err) {
                console.error("Agent loading error:", err);
                setError("Unable to load agents. Check your backend connection.");
            } finally {
                setLoading(false);
            }
        };

        fetchAgents();
    }, []);

    if (loading) {
        return <div className="agents-message">Loading agents...</div>;
    }

    if (error) {
        return <div className="agents-error">{error}</div>;
    }



    return (
        <div className="agents-page">
            <div className="agents-heading">
                <div>
                    <h1>Agents</h1>
                    <p>Manage your support team and assigned tickets.</p>
                </div>

                <div className="agents-header-actions">
                    <div className="agent-count">
                        <Users size={17} />
                        {agents.length} Total Agents
                    </div>

                    <button
                        className="add-agent-btn"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Plus size={18} />
                        Add Agent
                    </button>
                </div>
            </div>

            <div className="agent-stats-grid">
                <div className="agent-stat-card">
                    <div className="agent-stat-icon blue">
                        <Users size={22} />
                    </div>
                    <p>Total Agents</p>
                    <h2>{agents.length}</h2>
                </div>

                <div className="agent-stat-card">
                    <div className="agent-stat-icon lavender">
                        <Ticket size={22} />
                    </div>
                    <p>Assigned Tickets</p>
                    <h2>
                        {Object.values(ticketCounts).reduce(
                            (total, count) => total + count,
                            0
                        )}
                    </h2>
                </div>
            </div>

            <div className="agents-table-card">
                <div className="agents-table-heading">
                    <div>
                        <h2>Support Team</h2>
                        <p>Directory of all registered agents</p>
                    </div>

                    <span>{agents.length} Members</span>
                </div>

                <div className="agents-table-wrapper">
                    <table className="agents-table">
                        <thead>
                        <tr>
                            <th>Agent</th>
                            <th>Email</th>
                            <th>Department</th>
                            <th>Assigned Tickets</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {agents.map((agent) => (
                            <tr key={agent.id}>
                                <td>
                                    <div className="agent-name-cell">
                                        <div className="agent-avatar">
                                            <UserRound size={19} />
                                        </div>

                                        <div>
                                            <strong>{agent.name}</strong>
                                            <span>Agent #{agent.id}</span>
                                        </div>
                                    </div>
                                </td>


                                <td>{agent.email}</td>

                                <td>
                    <span className="department-badge">
                      {agent.department}
                    </span>
                                </td>

                                <td>
                    <span className="assigned-count">
                      {ticketCounts[agent.id] || 0}
                    </span>
                                </td>
                                <td>
                                    <button
                                        className="edit-agent-btn"
                                        onClick={() => setEditingAgent(agent)}
                                    >
                                        <Pencil size={15} />
                                        Edit
                                    </button>
                                </td>
                                <td>


                                <button
                                    className="delete-agent-btn"
                                    onClick={() => handleDeleteAgent(agent)}
                                >
                                    <Trash2 size={15} />
                                    Delete
                                </button>
                                    <button
                                        className="view-agent-tickets-btn"
                                        onClick={() => setViewingAgent(agent)}
                                    >
                                        <Eye size={15} />
                                        View Tickets
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {agents.length === 0 && (
                            <tr>
                                <td colSpan="6" className="empty-table">
                                    No agents found.
                                </td>
                            </tr>

                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <CreateAgentModal
                    onClose={() => setIsModalOpen(false)}
                    onCreated={(createdAgent) => {
                        setAgents((currentAgents) => [
                            ...currentAgents,
                            createdAgent,
                        ]);
                    }}
                />
            )}
            {editingAgent && (
                <EditAgentModal
                    agent={editingAgent}
                    onClose={() => setEditingAgent(null)}
                    onUpdated={(updatedAgent) => {
                        setAgents((currentAgents) =>
                            currentAgents.map((agent) =>
                                agent.id === updatedAgent.id
                                    ? updatedAgent
                                    : agent
                            )
                        );
                    }}
                />
            )}
            {viewingAgent && (
                <AgentTicketsModal
                    agent={viewingAgent}
                    onClose={() => setViewingAgent(null)}
                />
            )}
        </div>
    );
}

export default Agents;
