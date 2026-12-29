
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Ticket,
    Users,
    BarChart3,
    Settings,
    Headset,
    CircleHelp,
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {

    let currentUser = {};

    try {
        currentUser = JSON.parse(
            localStorage.getItem("authUser") || "{}"
        );
    } catch {
        currentUser = {};
    }

    const isAdmin = currentUser.role === "ADMIN";

    const isAgent = currentUser.role === "AGENT";

    const displayName = currentUser.name || currentUser.email || "User";

    const initials = displayName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("");

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                <div className="logo-icon">
                    <Headset size={23} />
                </div>
                <span>HelpDesk</span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-heading">WORKSPACE</p>

                <nav className="sidebar-nav">

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            isActive ? "nav-item active" : "nav-item"
                        }
                    >

                        <LayoutDashboard size={19} />
                        <span>{isAdmin ? "Dashboard" : "My Dashboard"}</span>
                    </NavLink>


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


                    {isAdmin && (
                        <>
                            <NavLink
                                to="/tickets"
                                className={({ isActive }) =>
                                    isActive ? "nav-item active" : "nav-item"
                                }
                            >
                                <Ticket size={19} />
                                <span>Tickets</span>
                            </NavLink>

                            <NavLink
                                to="/agents"
                                className={({ isActive }) =>
                                    isActive ? "nav-item active" : "nav-item"
                                }
                            >
                                <Users size={19} />
                                <span>Agents</span>
                            </NavLink>

                            <NavLink
                                to="/reports"
                                className={({ isActive }) =>
                                    isActive ? "nav-item active" : "nav-item"
                                }
                            >
                                <BarChart3 size={19} />
                                <span>Reports</span>
                            </NavLink>
                        </>
                    )}

                </nav>
            </div>

            <div className="sidebar-bottom">

                <NavLink to="/help" className="nav-item">
                    <CircleHelp size={19} />
                    <span>Help Center</span>
                </NavLink>

                {isAdmin && (
                    <NavLink to="/settings" className="nav-item">
                        <Settings size={19} />
                        <span>Settings</span>
                    </NavLink>
                )}

                <div className="sidebar-profile">

                    <div className="profile-avatar">
                        {initials || "U"}
                    </div>

                    <div>
                        <p className="profile-name">{displayName}</p>
                        <p className="profile-role">
                            {isAdmin ? "Administrator" : "Agent"}
                        </p>
                    </div>

                </div>

            </div>

        </aside>
    );
}

export default Sidebar;
