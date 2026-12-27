
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import "./App.css";

// Load pages only when the user visits them
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Tickets = lazy(() => import("./pages/Tickets.jsx"));
const Agents = lazy(() => import("./pages/Agents.jsx"));
const Reports = lazy(() => import("./pages/Reports.jsx"));
const Help = lazy(() => import("./pages/Help.jsx"));
const Settings = lazy(() => import("./pages/Settings.jsx"));

function App() {
    return (
        <BrowserRouter>
            <div className="app-layout">

                <Sidebar />

                <div className="main-area">

                    <Header />

                    <main className="page-content">
                        <Suspense
                            fallback={
                                <div style={{ padding: "24px", color: "#29434A" }}>
                                    Loading page...
                                </div>
                            }
                        >
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/tickets" element={<Tickets />} />
                                <Route path="/agents" element={<Agents />} />
                                <Route path="/reports" element={<Reports />} />
                                <Route path="/help" element={<Help />} />
                                <Route path="/settings" element={<Settings />} />
                            </Routes>
                        </Suspense>
                    </main>

                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
