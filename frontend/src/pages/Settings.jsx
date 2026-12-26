
import {
    Settings as SettingsIcon,
    Palette,
    Clock,
    ShieldCheck,
    Database,
    Bell,
} from "lucide-react";

import "./Settings.css";

function Settings() {
    const slaPolicies = [
        {
            priority: "Critical",
            hours: "2 Hours",
            color: "peach",
        },
        {
            priority: "High",
            hours: "8 Hours",
            color: "lavender",
        },
        {
            priority: "Medium",
            hours: "24 Hours",
            color: "blue",
        },
        {
            priority: "Low",
            hours: "48 Hours",
            color: "blue",
        },
    ];

    return (
        <div className="settings-page">

            <div className="settings-heading">
                <h1>Settings</h1>
                <p>
                    View application configuration and system preferences.
                </p>
            </div>

            {/* Appearance */}
            <div className="settings-card">

                <div className="settings-card-heading">
                    <div className="settings-icon blue">
                        <Palette size={21} />
                    </div>

                    <div>
                        <h2>Appearance</h2>
                        <p>Application color theme</p>
                    </div>
                </div>

                <div className="theme-preview">
                    <div className="theme-color">
                        <span style={{ background: "#B0E0E6" }} />
                        <p>Powder Blue</p>
                    </div>

                    <div className="theme-color">
                        <span style={{ background: "#E6E6FA" }} />
                        <p>Soft Lavender</p>
                    </div>

                    <div className="theme-color">
            <span
                className="theme-white"
                style={{ background: "#FFFFFF" }}
            />
                        <p>White</p>
                    </div>

                    <div className="theme-color">
                        <span style={{ background: "#FFB38A" }} />
                        <p>Sunset Peach</p>
                    </div>
                </div>

                <span className="settings-readonly">
          Current application theme
        </span>

            </div>

            {/* SLA Configuration */}
            <div className="settings-card">

                <div className="settings-card-heading">
                    <div className="settings-icon lavender">
                        <Clock size={21} />
                    </div>

                    <div>
                        <h2>SLA Configuration</h2>
                        <p>Configured resolution targets by priority</p>
                    </div>
                </div>

                <div className="sla-settings-list">
                    {slaPolicies.map((policy) => (
                        <div className="sla-setting-row" key={policy.priority}>
                            <div>
                <span className={`sla-priority ${policy.color}`}>
                  {policy.priority}
                </span>
                            </div>

                            <strong>{policy.hours}</strong>
                        </div>
                    ))}
                </div>

                <span className="settings-readonly">
          Managed through the Spring Boot backend
        </span>

            </div>

            {/* Ticket Management */}
            <div className="settings-card">

                <div className="settings-card-heading">
                    <div className="settings-icon peach">
                        <ShieldCheck size={21} />
                    </div>

                    <div>
                        <h2>Ticket Management</h2>
                        <p>Current ticket management behavior</p>
                    </div>
                </div>

                <div className="settings-info-row">
                    <span>Ticket deletion</span>
                    <strong>Soft Delete</strong>
                </div>

                <div className="settings-info-row">
                    <span>Ticket activity history</span>
                    <strong>Enabled</strong>
                </div>

                <div className="settings-info-row">
                    <span>Automatic SLA monitoring</span>
                    <strong>Enabled</strong>
                </div>

            </div>

            {/* System Information */}
            <div className="settings-card">

                <div className="settings-card-heading">
                    <div className="settings-icon blue">
                        <Database size={21} />
                    </div>

                    <div>
                        <h2>System Information</h2>
                        <p>Application technology stack</p>
                    </div>
                </div>

                <div className="settings-info-row">
                    <span>Frontend</span>
                    <strong>React + Vite</strong>
                </div>

                <div className="settings-info-row">
                    <span>Backend</span>
                    <strong>Java + Spring Boot</strong>
                </div>

                <div className="settings-info-row">
                    <span>Database</span>
                    <strong>MySQL</strong>
                </div>

                <div className="settings-info-row">
                    <span>API Client</span>
                    <strong>Axios</strong>
                </div>

            </div>

        </div>
    );
}

export default Settings;
