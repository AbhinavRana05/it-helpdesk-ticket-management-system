
import {
    Ticket,
    Users,
    Clock,
    History,
    BarChart3,
    CircleHelp,
} from "lucide-react";

import "./Help.css";

function Help() {
    const helpSections = [
        {
            icon: Ticket,
            title: "Ticket Management",
            description:
                "Create, update, search, filter and delete support tickets.",
            steps: [
                "Open the Tickets page.",
                "Click New Ticket to create a support request.",
                "Use search and filters to find specific tickets.",
                "Use Edit to update ticket details.",
            ],
        },
        {
            icon: Users,
            title: "Agent Management",
            description:
                "Manage your support team and monitor their assignments.",
            steps: [
                "Open the Agents page.",
                "Click Add Agent to register a new agent.",
                "Use Edit to update agent information.",
                "Check assigned ticket counts for each agent.",
            ],
        },
        {
            icon: Clock,
            title: "SLA Management",
            description:
                "Monitor service-level deadlines and identify breached tickets.",
            steps: [
                "Check SLA status in the Tickets page.",
                "ON_TRACK means the ticket is within its SLA deadline.",
                "BREACHED means the deadline has passed.",
                "COMPLETED means the ticket has been resolved or closed.",
            ],
        },
        {
            icon: History,
            title: "Ticket Activity History",
            description:
                "Track changes and activities performed on individual tickets.",
            steps: [
                "Open the Tickets page.",
                "Find the ticket you want to inspect.",
                "Click History in the Actions column.",
                "Review creation, updates, assignments and status changes.",
            ],
        },
        {
            icon: BarChart3,
            title: "Reports and Analytics",
            description:
                "Understand ticket distribution and support team performance.",
            steps: [
                "Open Reports from the sidebar.",
                "Review overall ticket statistics.",
                "Analyze ticket status and priority charts.",
                "Monitor department workload and resolution performance.",
            ],
        },
    ];

    return (
        <div className="help-page">

            <div className="help-heading">
                <div className="help-heading-icon">
                    <CircleHelp size={25} />
                </div>

                <div>
                    <h1>Help Center</h1>
                    <p>
                        Learn how to use the IT Helpdesk Ticket Management System.
                    </p>
                </div>
            </div>

            <div className="help-intro">
                <h2>How can we help you?</h2>
                <p>
                    Find guidance on managing tickets, agents, SLAs
                    and application reports.
                </p>
            </div>

            <div className="help-grid">

                {helpSections.map((section) => {
                    const Icon = section.icon;

                    return (
                        <div className="help-card" key={section.title}>

                            <div className="help-card-icon">
                                <Icon size={22} />
                            </div>

                            <h2>{section.title}</h2>

                            <p className="help-description">
                                {section.description}
                            </p>

                            <ul>
                                {section.steps.map((step, index) => (
                                    <li key={index}>{step}</li>
                                ))}
                            </ul>

                        </div>
                    );
                })}

            </div>

        </div>
    );
}

export default Help;
