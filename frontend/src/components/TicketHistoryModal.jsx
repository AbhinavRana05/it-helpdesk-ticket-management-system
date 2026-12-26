
import { useEffect, useState } from "react";
import { X, History } from "lucide-react";
import api from "../services/api";
import "./TicketHistoryModal.css";

function TicketHistoryModal({ ticket, onClose }) {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await api.get(
                    `/tickets/${ticket.id}/history`
                );

                setHistory(response.data);
            } catch (err) {
                console.error("History loading error:", err);
                setError("Unable to load ticket history.");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, [ticket.id]);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="ticket-modal history-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-heading">
                    <div>
                        <h2>Ticket Activity History</h2>
                        <p>
                            Ticket #{ticket.id} - {ticket.title}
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
                    <div className="history-message">
                        Loading activity history...
                    </div>
                )}

                {error && (
                    <div className="history-error">
                        {error}
                    </div>
                )}

                {!loading && !error && (
                    <div className="history-list">
                        {history.length === 0 ? (
                            <p className="history-empty">
                                No activity history found.
                            </p>
                        ) : (
                            history.map((item) => (
                                <div
                                    className="history-item"
                                    key={item.id}
                                >
                                    <div className="history-icon">
                                        <History size={18} />
                                    </div>

                                    <div className="history-details">
                                        <div className="history-top">
                                            <strong>
                                                {item.action.replace("_", " ")}
                                            </strong>

                                            <span>
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                                        </div>

                                        <p>{item.details}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default TicketHistoryModal;
