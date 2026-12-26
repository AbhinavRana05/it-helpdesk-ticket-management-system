
import { useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";
import "./CreateTicketModal.css";

function EditAgentModal({ agent, onClose, onUpdated }) {
    const [formData, setFormData] = useState({
        name: agent.name || "",
        email: agent.email || "",
        department: agent.department || "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.put(
                `/agents/${agent.id}`,
                formData
            );

            onUpdated(response.data);
            onClose();
        } catch (err) {
            console.error("Agent update error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to update agent. Please try again."
            );
        } finally {
            setLoading(false);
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
                        <h2>Edit Agent</h2>
                        <p>Update agent #{agent.id} details.</p>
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
                        <label htmlFor="edit-agent-name">Full Name</label>
                        <input
                            id="edit-agent-name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="edit-agent-email">Email Address</label>
                        <input
                            id="edit-agent-email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="edit-agent-department">Department</label>
                        <input
                            id="edit-agent-department"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                        />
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
                            disabled={loading}
                        >
                            {loading ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditAgentModal;
