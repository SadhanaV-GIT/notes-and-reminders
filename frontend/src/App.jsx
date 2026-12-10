
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  Outlet,
  useNavigate
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Notes from "./pages/Notes";
import Reminders from "./pages/Reminders";
import AIAssistant from "./pages/AIAssistant";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import "./App.css";

// Check whether a user is logged in
function ProtectedRoute() {
  const user = localStorage.getItem("user");

  return user ? <Outlet /> : <Navigate to="/login" replace />;
}

// Main application layout
function MainLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="app">

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">✿</div>
          <h2>Notes & Reminders</h2>
          <p>Your personal space</p>
        </div>

        <div className="nav-label">MENU</div>

        <nav>
          <NavLink to="/dashboard">
            <span>⌂</span> Dashboard
          </NavLink>

          <NavLink to="/notes">
            <span>▤</span> My Notes
          </NavLink>

          <NavLink to="/reminders">
            <span>◷</span> My Reminders
          </NavLink>

          <NavLink to="/ai-assistant">
            <span>✧</span> AI Assistant
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <span>♡</span>
          Stay organized, stay inspired.
        </div>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          Logout
        </button>

      </aside>

      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login and Signup */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected application pages */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/reminders" element={<Reminders />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
          </Route>
        </Route>

        {/* Default page */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Unknown routes */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
