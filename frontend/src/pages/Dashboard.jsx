
import { useEffect, useState } from "react";

import {
    Ticket,
    Clock,
    CheckCircle,
    AlertTriangle,
    Activity,
    Users,
} from "lucide-react";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    LabelList,
} from "recharts";

import api from "../services/api";
import "./Dashboard.css";

const chartColors = [
    "#B0E0E6",
    "#E6E6FA",
    "#FFB38A",
    "#FFFFFF",
];

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [tickets, setTickets] = useState([]);
    const [priorityData, setPriorityData] = useState([]);
    const [agentProfile, setAgentProfile] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const currentUser = (() => {
        try {
            return JSON.parse(
                localStorage.getItem("authUser") || "{}"
            );
        } catch {
            return {};
        }
    })();

    const isAgent = currentUser.role === "AGENT";

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                if (isAgent) {
                    const profileResponse = await api.get("/agents/me");

                    setAgentProfile(profileResponse.data);

                    const ticketsResponse = await api.get(
                        `/agents/${profileResponse.data.id}/tickets`
                    );

                    setTickets(
                        [...ticketsResponse.data].sort(
                            (a, b) =>
                                new Date(b.createdAt) -
                                new Date(a.createdAt)
                        )
                    );

                    return;
                }

                const [
                    dashboardResponse,
                    ticketsResponse,
                    priorityResponse,
                ] = await Promise.all([
                    api.get("/tickets/dashboard"),
                    api.get("/tickets"),
                    api.get("/tickets/dashboard/priorities"),
                ]);

                {isAgent && (
                    <NavLink
                        to="/tickets"
                        className={({ isActive }) =>
                            isActive ? "nav-item active" : "nav-item"
                        }
                    >
                        <Ticket size={19} />
                        <span>My Tickets</span>
                    </NavLink>
                )}

                setStats(dashboardResponse.data);

                setTickets(
                    [...ticketsResponse.data].sort(
                        (a, b) =>
                            new Date(b.createdAt) -
                            new Date(a.createdAt)
                    )
                );

                setPriorityData(priorityResponse.data);

            } catch (err) {
                console.error("Dashboard loading error:", err);

                setError(
                    "Unable to load dashboard data. Check your backend connection."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();

    }, [isAgent]);

    const statCards = stats
        ? [
            {
                title: "Total Tickets",
                value: stats.totalTickets,
                icon: Ticket,
                color: "blue",
            },
            {
                title: "Open Tickets",
                value: stats.openTickets,
                icon: Clock,
                color: "lavender",
            },
            {
                title: "In Progress",
                value: stats.inProgressTickets,
                icon: Activity,
                color: "peach",
            },
            {
                title: "Resolved Tickets",
                value: stats.resolvedTickets,
                icon: CheckCircle,
                color: "blue",
            },
            {
                title: "SLA Breached",
                value: stats.breachedTickets,
                icon: AlertTriangle,
                color: "peach",
            },
            {
                title: "Active Tickets",
                value: stats.activeTickets,
                icon: Users,
                color: "lavender",
            },
        ]
        : [];

    const statusData = stats
        ? [
            { name: "Open", value: stats.openTickets },
            { name: "In Progress", value: stats.inProgressTickets },
            { name: "Resolved", value: stats.resolvedTickets },
            { name: "Closed", value: stats.closedTickets },
        ]
        : [];

    if (loading) {
        return (
            <div className="dashboard-message">
                Loading dashboard...
            </div>
        );
    }

    if (error) {
        return (
            <div className="dashboard-error">
                {error}
            </div>
        );
    }

    // AGENT DASHBOARD
    if (isAgent) {
        const countStatus = (status) =>
            tickets.filter(
                (ticket) => ticket.status === status
            ).length;

        const agentStatCards = [
            {
                title: "Assigned Tickets",
                value: tickets.length,
                icon: Ticket,
                color: "blue",
            },
            {
                title: "Open Tickets",
                value: countStatus("OPEN"),
                icon: Clock,
                color: "lavender",
            },
            {
                title: "In Progress",
                value: countStatus("IN_PROGRESS"),
                icon: Activity,
                color: "peach",
            },
            {
                title: "Resolved Tickets",
                value: countStatus("RESOLVED"),
                icon: CheckCircle,
                color: "blue",
            },
        ];

        return (
            <div className="dashboard">

                <div className="dashboard-heading">
                    <div>
                        <h1>My Dashboard</h1>
                        <p>
                            Welcome back, {agentProfile?.name || currentUser.name}!
                            Here are your assigned tickets.
                        </p>
                    </div>
                </div>

                <div className="stats-grid">
                    {agentStatCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div className="stat-card" key={card.title}>
                                <div className={`stat-icon ${card.color}`}>
                                    <Icon size={22} />
                                </div>

                                <p>{card.title}</p>
                                <h2>{card.value}</h2>
                            </div>
                        );
                    })}
                </div>

                <div className="dashboard-section">

                    <div className="section-heading">
                        <h2>My Assigned Tickets</h2>
                        <p>Tickets assigned to your account</p>
                    </div>

                    <div className="ticket-table-wrapper">
                        <table className="ticket-table">
                            <thead>
                            <tr>
                                <th>Ticket</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>SLA Status</th>
                            </tr>
                            </thead>

                            <tbody>
                            {tickets.map((ticket) => (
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
                                            <span className={`status-badge ${ticket.status?.toLowerCase()}`}>
                                                {ticket.status?.replace("_", " ")}
                                            </span>
                                    </td>

                                    <td>
                                        {ticket.slaStatus || "Not available"}
                                    </td>
                                </tr>
                            ))}

                            {tickets.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="empty-table">
                                        No tickets are currently assigned to you.
                                    </td>
                                </tr>
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        );
    }

    // ADMIN DASHBOARD
    return (
        <div className="dashboard">

            <div className="dashboard-heading">
                <div>
                    <h1>Dashboard</h1>
                    <p>
                        Welcome back! Here's what's happening with your tickets.
                    </p>
                </div>

                <div className="resolution-card">
                    <span>Resolution Rate</span>
                    <strong>
                        {stats.resolutionPercentage.toFixed(1)}%
                    </strong>
                </div>
            </div>

            <div className="stats-grid">
                {statCards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div className="stat-card" key={card.title}>
                            <div className={`stat-icon ${card.color}`}>
                                <Icon size={22} />
                            </div>

                            <p>{card.title}</p>
                            <h2>{card.value}</h2>
                        </div>
                    );
                })}
            </div>

            <div className="charts-grid">

                <div className="dashboard-section chart-card">
                    <div className="section-heading">
                        <h2>Ticket Status Overview</h2>
                        <p>Distribution of tickets by status</p>
                    </div>

                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={260}>
                            <PieChart>
                                <Pie
                                    label={({ value }) => value}
                                    data={statusData}
                                    dataKey="value"
                                    nameKey="name"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={90}
                                    paddingAngle={3}
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell
                                            key={entry.name}
                                            fill={chartColors[index]}
                                            stroke="#567078"
                                            strokeWidth={1}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="chart-legend">
                        {statusData.map((item, index) => (
                            <div className="legend-item" key={item.name}>
                                <span
                                    className="legend-dot"
                                    style={{
                                        backgroundColor: chartColors[index],
                                    }}
                                />
                                {item.name}: {item.value}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="dashboard-section chart-card">
                    <div className="section-heading">
                        <h2>Priority Distribution</h2>
                        <p>Tickets grouped by priority</p>
                    </div>

                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={290}>
                            <BarChart
                                data={priorityData}
                                margin={{
                                    top: 10,
                                    right: 10,
                                    left: -15,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    vertical={false}
                                    stroke="#B0E0E6"
                                />

                                <XAxis
                                    dataKey="priority"
                                    tick={{ fill: "#567078", fontSize: 11 }}
                                    axisLine={{ stroke: "#B0E0E6" }}
                                    tickLine={false}
                                />

                                <YAxis
                                    allowDecimals={false}
                                    tick={{ fill: "#567078", fontSize: 11 }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="totalTickets"
                                    name="Tickets"
                                    radius={[8, 8, 0, 0]}
                                >
                                    <LabelList
                                        dataKey="totalTickets"
                                        position="top"
                                        fill="#29434A"
                                        fontSize={13}
                                    />

                                    {priorityData.map((entry, index) => (
                                        <Cell
                                            key={entry.priority}
                                            fill={chartColors[index % chartColors.length]}
                                            stroke="#567078"
                                            strokeWidth={0.5}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

            <div className="dashboard-section">
                <div className="section-heading">
                    <h2>Recent Tickets</h2>
                    <p>Latest tickets created in the system</p>
                </div>

                <div className="ticket-table-wrapper">
                    <table className="ticket-table">
                        <thead>
                        <tr>
                            <th>Ticket</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Assigned Agent</th>
                        </tr>
                        </thead>

                        <tbody>
                        {tickets.slice(0, 5).map((ticket) => (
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
                                        <span className={`status-badge ${ticket.status?.toLowerCase()}`}>
                                            {ticket.status?.replace("_", " ")}
                                        </span>
                                </td>

                                <td>
                                    {ticket.agent?.name || "Unassigned"}
                                </td>
                            </tr>
                        ))}

                        {tickets.length === 0 && (
                            <tr>
                                <td colSpan="4" className="empty-table">
                                    No tickets found.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default Dashboard;
