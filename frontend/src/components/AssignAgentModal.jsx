
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";
import "./CreateTicketModal.css";

function AssignAgentModal({ ticket, onClose, onAssigned }) {
    const [agents, setAgents] = useState([]);
    const [agentId, setAgentId] = useState(
        ticket.agent?.id?.toString() || ""
    );
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAgents = async () => {
            try {
                const response = await api.get("/agents");
                setAgents(response.data);
            } catch (err) {
                console.error("Agent loading error:", err);
                setError("Unable to load agents.");
            } finally {
                setLoading(false);
            }
        };

        fetchAgents();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!agentId) {
            setError("Please select an agent.");
            return;
        }

        setSubmitting(true);
        setError("");

        try {
            const response = await api.put(
                `/tickets/${ticket.id}/assign/${agentId}`
            );

            onAssigned(response.data);
            onClose();
        } catch (err) {
            console.error("Assignment error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to assign ticket. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="ticket-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-heading">
                    <div>
                        <h2>Assign Ticket</h2>
                        <p>
                            Assign ticket #{ticket.id} to a support agent.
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

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="agent-select">
                            Select Support Agent
                        </label>

                        {loading ? (
                            <p>Loading agents...</p>
                        ) : (
                            <select
                                id="agent-select"
                                value={agentId}
                                onChange={(e) => setAgentId(e.target.value)}
                                required
                            >
                                <option value="">Choose an agent</option>

                                {agents.map((agent) => (
                                    <option
                                        key={agent.id}
                                        value={agent.id}
                                    >
                                        {agent.name} - {agent.department}
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>

                    {error && (
                        <div className="form-error">{error}</div>
                    )}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="submit-ticket-btn"
                            disabled={loading || submitting || agents.length === 0}
                        >
                            {submitting ? "Assigning..." : "Assign Ticket"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AssignAgentModal;
