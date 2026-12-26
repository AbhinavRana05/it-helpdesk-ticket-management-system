
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";
import "./AgentTicketsModal.css";

function AgentTicketsModal({ agent, onClose }) {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAgentTickets = async () => {
            try {
                const response = await api.get(
                    `/agents/${agent.id}/tickets`
                );

                setTickets(response.data);
            } catch (err) {
                console.error("Agent tickets error:", err);
                setError("Unable to load assigned tickets.");
            } finally {
                setLoading(false);
            }
        };

        fetchAgentTickets();
    }, [agent.id]);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="ticket-modal agent-tickets-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-heading">
                    <div>
                        <h2>{agent.name}'s Tickets</h2>
                        <p>
                            Assigned tickets in {agent.department}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                    >
                        <X size={21} />
                    </button>
                </div>

                {loading && (
                    <p className="agent-tickets-message">
                        Loading assigned tickets...
                    </p>
                )}

                {error && (
                    <p className="agent-tickets-error">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <>
                        <div className="agent-ticket-summary">
                            Total Assigned Tickets: {tickets.length}
                        </div>

                        {tickets.length === 0 ? (
                            <p className="agent-tickets-message">
                                No tickets assigned to this agent.
                            </p>
                        ) : (
                            <div className="agent-tickets-list">
                                {tickets.map((ticket) => (
                                    <div
                                        className="agent-ticket-item"
                                        key={ticket.id}
                                    >
                                        <div>
                                            <strong>{ticket.title}</strong>
                                            <p>Ticket #{ticket.id}</p>
                                        </div>

                                        <div className="agent-ticket-badges">
                      <span>
                        {ticket.priority}
                      </span>

                                            <span>
                        {ticket.status.replace("_", " ")}
                      </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default AgentTicketsModal;
