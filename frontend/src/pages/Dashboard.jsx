
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [reminders, setReminders] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const notesResponse = await api.get("/notes");
      setNotes(notesResponse.data);
    } catch (error) {
      console.log("Error fetching notes:", error);
    }

    try {
      const remindersResponse = await api.get("/reminders");
      setReminders(remindersResponse.data);
    } catch (error) {
      console.log("Error fetching reminders:", error);
    }
  };

  const completed = reminders.filter(
    (reminder) => reminder.completed
  ).length;

  const pending = reminders.length - completed;

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Welcome back! ✿</h1>
        <p>Here's your productivity overview.</p>
      </div>

      <div className="stats-grid">

        <div className="stat-card notes-stat">
          <span>✎</span>
          <h2>{notes.length}</h2>
          <p>Total Notes</p>
        </div>

        <div className="stat-card reminders-stat">
          <span>◷</span>
          <h2>{reminders.length}</h2>
          <p>Total Reminders</p>
        </div>

        <div className="stat-card pending-stat">
          <span>◉</span>
          <h2>{pending}</h2>
          <p>Pending Tasks</p>
        </div>

        <div className="stat-card completed-stat">
          <span>✓</span>
          <h2>{completed}</h2>
          <p>Completed Tasks</p>
        </div>

      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>

        <div className="action-grid">

          <Link to="/notes" className="action-card">
            <span>✎</span>
            <h3>Create a New Note</h3>
            <p>Write down your thoughts and ideas.</p>
          </Link>

          <Link to="/reminders" className="action-card">
            <span>◷</span>
            <h3>Add a Reminder</h3>
            <p>Never forget your important tasks.</p>
          </Link>

          <Link to="/notes" className="action-card">
            <span>♡</span>
            <h3>View Your Notes</h3>
            <p>Manage all your saved notes.</p>
          </Link>

          <Link to="/reminders" className="action-card">
            <span>✓</span>
            <h3>View Your Tasks</h3>
            <p>Track your pending and completed tasks.</p>
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Dashboard;
