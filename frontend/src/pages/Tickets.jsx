
import { useEffect, useState } from "react";
// import { Search } from "lucide-react";
import api from "../services/api";
import "./Tickets.css";
// import { Pencil } from "lucide-react";
import EditTicketModal from "../components/EditTicketModal";
import { Search, Pencil, Trash2, UserPlus,History } from "lucide-react";
import AssignAgentModal from "../components/AssignAgentModal";
import TicketHistoryModal from "../components/TicketHistoryModal";

function Tickets() {
    const [viewingTicket, setViewingTicket] = useState(null);

    const [assigningTicket, setAssigningTicket] = useState(null);

    const handleStatusChange = async (ticket, newStatus) => {
        try {
            const response = await api.put(
                `/tickets/${ticket.id}/status`,
                null,
                {
                    params: {
                        status: newStatus,
                    },
                }
            );

            setTickets((currentTickets) =>
                currentTickets.map((item) =>
                    item.id === ticket.id ? response.data : item
                )
            );
        } catch (err) {
            console.error("Status update error:", err);
            alert("Unable to update ticket status.");
        }
    };

    const handleDelete = async (ticket) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete ticket #${ticket.id}?`
        );

        if (!confirmed) return;

        try {
            await api.delete(`/tickets/${ticket.id}`);

            setTickets((currentTickets) =>
                currentTickets.filter((item) => item.id !== ticket.id)
            );
        } catch (err) {
            console.error("Ticket deletion error:", err);
            alert("Unable to delete ticket. Please try again.");
        }
    };

    const [editingTicket, setEditingTicket] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [priorityFilter, setPriorityFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const currentUser = JSON.parse(
        localStorage.getItem("authUser") || "{}"
    );

    const isAgent = currentUser.role === "AGENT";


    useEffect(() => {
        const fetchTickets = async () => {
            try {
                if (isAgent) {
                    const profileResponse = await api.get("/agents/me");

                    const ticketsResponse = await api.get(
                        `/agents/${profileResponse.data.id}/tickets`
                    );

                    setTickets(ticketsResponse.data);
                    return;
                }

                const response = await api.get("/tickets");
                setTickets(response.data);

            } catch (err) {
                console.error("Ticket loading error:", err);
                setError("Unable to load tickets.");
            } finally {
                setLoading(false);
            }
        };

        fetchTickets();

    }, [isAgent]);


    const filteredTickets = tickets.filter((ticket) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            ticket.title.toLowerCase().includes(searchText) ||
            ticket.description.toLowerCase().includes(searchText) ||
            String(ticket.id).includes(searchText);

        const matchesStatus =
            statusFilter === "ALL" || ticket.status === statusFilter;

        const matchesPriority =
            priorityFilter === "ALL" || ticket.priority === priorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    if (loading) {
        return <div className="tickets-message">Loading tickets...</div>;
    }

    if (error) {
        return <div className="tickets-error">{error}</div>;
    }

    return (
        <div className="tickets-page">

            <div className="tickets-heading">
                <div>
                    <h1>{isAgent ? "My Tickets" : "Tickets"}</h1>

                    <p>
                        {isAgent
                            ? "View and update tickets assigned to you."
                            : "View and manage all support tickets."}
                    </p>
                </div>

                <div className="ticket-count">
                    {tickets.length} Total Tickets
                </div>
            </div>

            <div className="ticket-filters">

                <div className="ticket-search">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search by title, description or ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="ALL">All Statuses</option>
                    <option value="OPEN">Open</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                    <option value="CLOSED">Closed</option>
                </select>

                <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                >
                    <option value="ALL">All Priorities</option>
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                </select>

            </div>

            <div className="tickets-table-card">

                <div className="tickets-table-heading">
                    <h2>All Tickets</h2>
                    <span>{filteredTickets.length} results</span>
                </div>

                <div className="ticket-table-wrapper">


                    <table className="ticket-table">
                        <thead>
                        <tr>
                            <th>Ticket</th>
                            <th>Priority</th>
                            <th>Status</th>
                            {!isAgent && <th>Assigned Agent</th>}
                            <th>SLA Status</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {filteredTickets.map((ticket) => (
                            <tr key={ticket.id}>

                                <td>
                                    <div className="ticket-title">
                                        {ticket.title}
                                    </div>
                                    <span className="ticket-id">
                        #{ticket.id}
                    </span>
                                </td>

                                <td>
                    <span className={`priority-badge ${ticket.priority?.toLowerCase()}`}>
                        {ticket.priority}
                    </span>
                                </td>

                                <td>
                                    <select
                                        className={`ticket-status-select ${ticket.status?.toLowerCase()}`}
                                        value={ticket.status}
                                        onChange={(e) =>
                                            handleStatusChange(ticket, e.target.value)
                                        }
                                    >
                                        <option value="OPEN">Open</option>
                                        <option value="IN_PROGRESS">In Progress</option>
                                        <option value="RESOLVED">Resolved</option>
                                        <option value="CLOSED">Closed</option>
                                    </select>
                                </td>

                                {!isAgent && (
                                    <td>
                                        {ticket.agent?.name || "Unassigned"}
                                    </td>
                                )}

                                <td>
                                    {ticket.slaStatus || "Pending"}
                                </td>

                                <td>
                                    {!isAgent && (
                                        <>
                                            <button
                                                className="edit-ticket-btn"
                                                onClick={() => setEditingTicket(ticket)}
                                            >
                                                <Pencil size={15} />
                                                Edit
                                            </button>

                                            <button
                                                className="delete-ticket-btn"
                                                onClick={() => handleDelete(ticket)}
                                            >
                                                <Trash2 size={15} />
                                                Delete
                                            </button>

                                            <button
                                                className="assign-ticket-btn"
                                                onClick={() => setAssigningTicket(ticket)}
                                            >
                                                <UserPlus size={15} />
                                                Assign
                                            </button>
                                        </>
                                    )}

                                    <button
                                        className="history-ticket-btn"
                                        onClick={() => setViewingTicket(ticket)}
                                    >
                                        <History size={15} />
                                        History
                                    </button>
                                </td>

                            </tr>
                        ))}

                        {filteredTickets.length === 0 && (
                            <tr>
                                <td
                                    colSpan={isAgent ? 5 : 6}
                                    className="empty-table"
                                >
                                    {isAgent
                                        ? "No tickets are currently assigned to you."
                                        : "No matching tickets found."}
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>


                </div>
            </div>

            {editingTicket && (
                <EditTicketModal
                    ticket={editingTicket}
                    onClose={() => setEditingTicket(null)}
                    onUpdated={(updatedTicket) => {
                        setTickets((currentTickets) =>
                            currentTickets.map((ticket) =>
                                ticket.id === updatedTicket.id
                                    ? updatedTicket
                                    : ticket
                            )
                        );
                    }}
                />
            )}

            {assigningTicket && (
                <AssignAgentModal
                    ticket={assigningTicket}
                    onClose={() => setAssigningTicket(null)}
                    onAssigned={(updatedTicket) => {
                        setTickets((currentTickets) =>
                            currentTickets.map((ticket) =>
                                ticket.id === updatedTicket.id
                                    ? updatedTicket
                                    : ticket
                            )
                        );
                    }}
                />
            )}
            {viewingTicket && (
                <TicketHistoryModal
                    ticket={viewingTicket}
                    onClose={() => setViewingTicket(null)}
                />
            )}
        </div>
    );
}

export default Tickets;
