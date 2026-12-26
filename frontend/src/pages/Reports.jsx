
import { useEffect, useState } from "react";

import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

import api from "../services/api";
import "./Reports.css";

const chartColors = [
    "#B0E0E6",
    "#E6E6FA",
    "#FFB38A",
    "#FFFFFF",
];

function Reports() {
    const [stats, setStats] = useState(null);
    const [priorities, setPriorities] = useState([]);
    const [departments, setDepartments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch report data from Spring Boot
    useEffect(() => {
        const fetchReports = async () => {
            try {
                const [
                    statsResponse,
                    priorityResponse,
                    departmentResponse,
                ] = await Promise.all([
                    api.get("/tickets/dashboard"),
                    api.get("/tickets/dashboard/priorities"),
                    api.get("/tickets/dashboard/departments"),
                ]);

                setStats(statsResponse.data);
                setPriorities(priorityResponse.data);
                setDepartments(departmentResponse.data);

            } catch (err) {
                console.error("Reports loading error:", err);
                setError("Unable to load reports. Check your backend connection.");
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    // Loading state
    if (loading) {
        return (
            <div className="reports-message">
                Loading reports...
            </div>
        );
    }

    // Error state
    if (error || !stats) {
        return (
            <div className="reports-error">
                {error || "Report data is unavailable."}
            </div>
        );
    }

    // Ticket status data
    const statusData = [
        {
            name: "Open",
            value: stats.openTickets,
        },
        {
            name: "In Progress",
            value: stats.inProgressTickets,
        },
        {
            name: "Resolved",
            value: stats.resolvedTickets,
        },
        {
            name: "Closed",
            value: stats.closedTickets,
        },
    ];

    // Report statistics cards
    const reportCards = [
        {
            title: "Total Tickets",
            value: stats.totalTickets,
        },
        {
            title: "Active Tickets",
            value: stats.activeTickets,
        },
        {
            title: "Resolved Tickets",
            value: stats.resolvedTickets,
        },
        {
            title: "SLA Breached",
            value: stats.breachedTickets,
        },
    ];

    return (
        <div className="reports-page">

            {/* Page Heading */}
            <div className="reports-heading">
                <div>
                    <h1>Reports & Analytics</h1>
                    <p>
                        Monitor ticket performance and support team workload.
                    </p>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="reports-stats-grid">
                {reportCards.map((card) => (
                    <div
                        className="report-stat-card"
                        key={card.title}
                    >
                        <p>{card.title}</p>
                        <h2>{card.value}</h2>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="reports-charts-grid">

                {/* 1. Ticket Status Doughnut Chart */}
                <div className="report-chart-card">

                    <div className="report-section-heading">
                        <h2>Ticket Status</h2>
                        <p>Current distribution of tickets</p>
                    </div>

                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie
                                data={statusData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                innerRadius={55}
                                outerRadius={95}
                                paddingAngle={3}
                                label={({ value }) => value}
                            >
                                {statusData.map((item, index) => (
                                    <Cell
                                        key={item.name}
                                        fill={chartColors[index]}
                                        stroke="#567078"
                                        strokeWidth={1}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>

                    {/* Ticket Status Legend */}
                    <div className="report-chart-legend">
                        {statusData.map((item, index) => (
                            <div
                                className="report-legend-item"
                                key={item.name}
                            >
                <span
                    className="report-legend-dot"
                    style={{
                        backgroundColor: chartColors[index],
                    }}
                />

                                {item.name}: {item.value}
                            </div>
                        ))}
                    </div>

                </div>

                {/* 2. Priority Distribution Chart */}
                <div className="report-chart-card">

                    <div className="report-section-heading">
                        <h2>Priority Distribution</h2>
                        <p>Tickets grouped by priority</p>
                    </div>

                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart
                            data={priorities}
                            margin={{
                                top: 20,
                                right: 15,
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
                                tick={{
                                    fill: "#567078",
                                    fontSize: 11,
                                }}
                                axisLine={{
                                    stroke: "#B0E0E6",
                                }}
                                tickLine={false}
                            />

                            <YAxis
                                allowDecimals={false}
                                tick={{
                                    fill: "#567078",
                                    fontSize: 11,
                                }}
                                axisLine={false}
                                tickLine={false}
                            />

                            <Tooltip />

                            <Bar
                                dataKey="totalTickets"
                                name="Tickets"
                                radius={[7, 7, 0, 0]}
                                label={{
                                    position: "top",
                                    fill: "#29434A",
                                    fontSize: 13,
                                }}
                            >
                                {priorities.map((item, index) => (
                                    <Cell
                                        key={item.priority}
                                        fill={chartColors[index % chartColors.length]}
                                        stroke="#567078"
                                        strokeWidth={0.5}
                                    />
                                ))}
                            </Bar>

                        </BarChart>
                    </ResponsiveContainer>

                </div>

                {/* 3. Department Workload Horizontal Chart */}
                <div className="report-chart-card department-chart">

                    <div className="report-section-heading">
                        <h2>Department Workload</h2>
                        <p>Number of assigned tickets per department</p>
                    </div>

                    {departments.length === 0 ? (

                        <p className="report-empty">
                            No department data available.
                        </p>

                    ) : (

                        <ResponsiveContainer width="100%" height={280}>
                            <BarChart
                                data={departments}
                                layout="vertical"
                                margin={{
                                    top: 15,
                                    right: 45,
                                    left: 20,
                                    bottom: 15,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="3 3"
                                    horizontal={false}
                                    stroke="#B0E0E6"
                                />

                                <XAxis
                                    type="number"
                                    allowDecimals={false}
                                    tick={{
                                        fill: "#567078",
                                        fontSize: 11,
                                    }}
                                    axisLine={{
                                        stroke: "#B0E0E6",
                                    }}
                                    tickLine={false}
                                />

                                <YAxis
                                    type="category"
                                    dataKey="department"
                                    width={110}
                                    tick={{
                                        fill: "#567078",
                                        fontSize: 12,
                                    }}
                                    axisLine={false}
                                    tickLine={false}
                                />

                                <Tooltip />

                                <Bar
                                    dataKey="totalTickets"
                                    name="Assigned Tickets"
                                    fill="#FFB38A"
                                    radius={[0, 8, 8, 0]}
                                    maxBarSize={35}
                                    label={{
                                        position: "right",
                                        fill: "#29434A",
                                        fontSize: 13,
                                    }}
                                />

                            </BarChart>
                        </ResponsiveContainer>

                    )}

                </div>

            </div>

            {/* Resolution Performance */}
            <div className="resolution-report">

                <div>
                    <h2>Resolution Performance</h2>
                    <p>
                        Overall percentage of tickets resolved or closed.
                    </p>
                </div>

                <strong>
                    {Number(stats.resolutionPercentage).toFixed(1)}%
                </strong>

            </div>

        </div>
    );
}

export default Reports;
