
import { useState } from "react";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Login from "./pages/Login";

import "./App.css";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Tickets = lazy(() => import("./pages/Tickets.jsx"));
const Agents = lazy(() => import("./pages/Agents.jsx"));
const Reports = lazy(() => import("./pages/Reports.jsx"));
const Help = lazy(() => import("./pages/Help.jsx"));
const Settings = lazy(() => import("./pages/Settings.jsx"));

function getSavedUser() {
    const token = localStorage.getItem("accessToken");
    const savedUser = localStorage.getItem("authUser");

    if (!token || !savedUser) {
        return null;
    }

    try {
        return JSON.parse(savedUser);
    } catch {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("authUser");
        return null;
    }
}

function App() {
    const [user, setUser] = useState(getSavedUser);

    const handleLogin = () => {
        setUser(getSavedUser());
    };

    const isAdmin = user?.role === "ADMIN";

    const handleLogout = () => {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("authUser");
        setUser(null);
    };

    if (!user) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <BrowserRouter>
            <div className="app-layout">

                <Sidebar />

                <div className="main-area">

                    <Header user={user} onLogout={handleLogout} />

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
                                <Route
                                    path="/agents"
                                    element={isAdmin ? <Agents /> : <Navigate to="/" replace />}
                                />

                                <Route
                                    path="/reports"
                                    element={isAdmin ? <Reports /> : <Navigate to="/" replace />}
                                />

                                <Route
                                    path="/settings"
                                    element={isAdmin ? <Settings /> : <Navigate to="/" replace />}
                                />
                                <Route path="/help" element={<Help />} />
                            </Routes>
                        </Suspense>
                    </main>

                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
