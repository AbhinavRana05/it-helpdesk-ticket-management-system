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
                    <NavLink to="/" end className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <LayoutDashboard size={19} />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/tickets" className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <Ticket size={19} />
                        <span>Tickets</span>
                    </NavLink>

                    <NavLink to="/agents" className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <Users size={19} />
                        <span>Agents</span>
                    </NavLink>

                    <NavLink to="/reports" className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <BarChart3 size={19} />
                        <span>Reports</span>
                    </NavLink>
                </nav>
            </div>

            <div className="sidebar-bottom">
                <NavLink to="/help" className="nav-item">
                    <CircleHelp size={19} />
                    <span>Help Center</span>
                </NavLink>

                <NavLink to="/settings" className="nav-item">
                    <Settings size={19} />
                    <span>Settings</span>
                </NavLink>

                <div className="sidebar-profile">
                    <div className="profile-avatar">AD</div>
                    <div>
                        <p className="profile-name">Admin User</p>
                        <p className="profile-role">Administrator</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;