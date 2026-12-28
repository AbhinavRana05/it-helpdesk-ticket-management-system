
import { useState } from "react";
import {
    Search,
    Bell,
    Plus,
    LogOut,
} from "lucide-react";

import CreateTicketModal from "./CreateTicketModal";
import "./Header.css";

function Header({ user, onLogout }) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const isAdmin = user?.role === "ADMIN";

    const displayName = user?.name || user?.email || "User";

    const initials = displayName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

    const handleTicketCreated = () => {
        setIsModalOpen(false);
        window.location.reload();
    };

    return (
        <>
            <header className="header">
                <div className="header-search">
                    <Search size={19} />

                    <input
                        type="text"
                        placeholder="Search tickets, agents..."
                    />

                    <span className="search-shortcut">Ctrl K</span>
                </div>

                <div className="header-actions">

                    {isAdmin && (
                        <button
                            className="create-ticket-btn"
                            onClick={() => setIsModalOpen(true)}
                        >
                            <Plus size={18} />
                            New Ticket
                        </button>
                    )}

                    <button
                        className="notification-btn"
                        aria-label="Notifications"
                        type="button"
                    >
                        <Bell size={20} />
                        <span className="notification-dot"></span>
                    </button>

                    <div className="header-user">
                        <div className="header-user-info">
                            <p className="header-user-name">
                                {displayName}
                            </p>

                            <p className="header-user-role">
                                {isAdmin ? "Administrator" : "Agent"}
                            </p>
                        </div>

                        <div className="header-avatar">
                            {initials || "U"}
                        </div>

                        <button
                            className="header-logout-btn"
                            onClick={onLogout}
                            type="button"
                            title="Logout"
                            aria-label="Logout"
                        >
                            <LogOut size={19} />
                        </button>
                    </div>
                </div>
            </header>

            {isModalOpen && isAdmin && (
                <CreateTicketModal
                    onClose={() => setIsModalOpen(false)}
                    onCreated={handleTicketCreated}
                />
            )}
        </>
    );
}

export default Header;
