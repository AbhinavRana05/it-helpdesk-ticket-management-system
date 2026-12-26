
import { useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";
import "./CreateTicketModal.css";

function CreateAgentModal({ onClose, onCreated }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        department: "",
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
            const response = await api.post("/agents", formData);
            onCreated(response.data);
            onClose();
        } catch (err) {
            console.error("Agent creation error:", err);
            setError(
                err.response?.data?.message ||
                "Unable to create agent. Please check the details."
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
                        <h2>Add New Agent</h2>
                        <p>Enter the details of your support team member.</p>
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
                        <label htmlFor="agent-name">Full Name</label>
                        <input
                            id="agent-name"
                            name="name"
                            type="text"
                            placeholder="Enter agent name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="agent-email">Email Address</label>
                        <input
                            id="agent-email"
                            name="email"
                            type="email"
                            placeholder="Enter email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="agent-department">Department</label>
                        <input
                            id="agent-department"
                            name="department"
                            type="text"
                            placeholder="e.g. IT Support"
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
                            {loading ? "Adding..." : "Add Agent"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateAgentModal;