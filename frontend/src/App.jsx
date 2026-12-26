import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard.jsx";
import "./App.css";
import Tickets from "./pages/Tickets";
import Agents from "./pages/Agents";
import Reports from "./pages/Reports";
import Help from "./pages/Help";
import Settings from "./pages/Settings";

function Placeholder({ title }) {
  return (
      <div className="page-placeholder">
        <h1>{title}</h1>
        <p>This section is under development.</p>
      </div>
  );
}

function App() {
  return (
      <BrowserRouter>
        <div className="app-layout">
          <Sidebar />

          <div className="main-area">
            <Header />

            <main className="page-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                  <Route path="/tickets" element={<Tickets />} />
                  <Route path="/agents" element={<Agents />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/help" element={<Help />} />
                  <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>
          </div>
        </div>
      </BrowserRouter>
  );
}

export default App;