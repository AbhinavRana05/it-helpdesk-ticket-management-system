
import { useState } from "react";
import { Search, Bell, Plus } from "lucide-react";
import CreateTicketModal from "./CreateTicketModal";
import "./Header.css";

function Header() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleTicketCreated = () => {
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
                    <button
                        className="create-ticket-btn"
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Plus size={18} />
                        New Ticket
                    </button>

                    <button className="notification-btn">
                        <Bell size={20} />
                        <span className="notification-dot"></span>
                    </button>

                    <div className="header-avatar">AD</div>
                </div>
            </header>

            {isModalOpen && (
                <CreateTicketModal
                    onClose={() => setIsModalOpen(false)}
                    onCreated={handleTicketCreated}
                />
            )}
        </>
    );
}

export default Header;
