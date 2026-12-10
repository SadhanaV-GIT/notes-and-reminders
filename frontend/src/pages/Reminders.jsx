
import React, { useEffect, useState } from "react";
import api from "../services/api";

function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [filter, setFilter] = useState("All");

  // Fetch reminders
  const fetchReminders = async () => {
    try {
      const response = await api.get("/reminders");
      setReminders(response.data);
    } catch (error) {
      console.log("Error fetching reminders:", error);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  // Add reminder
  const addReminder = async () => {
    if (!title.trim() || !dateTime) {
      alert("Please enter title and date/time");
      return;
    }

    try {
      await api.post("/reminders", {
        title,
        description,
        reminderDateTime: dateTime,
        completed: false
      });

      setTitle("");
      setDescription("");
      setDateTime("");
      fetchReminders();
    } catch (error) {
      alert("Unable to save reminder");
    }
  };

  // Delete reminder
  const deleteReminder = async (id) => {
    try {
      await api.delete(`/reminders/${id}`);
      fetchReminders();
    } catch (error) {
      alert("Unable to delete reminder");
    }
  };

  // Complete or undo reminder
  const completeReminder = async (reminder) => {
    try {
      await api.put(`/reminders/${reminder.id}`, {
        ...reminder,
        completed: !reminder.completed
      });

      fetchReminders();
    } catch (error) {
      alert("Unable to update reminder");
    }
  };

  // Filter reminders
  const filteredReminders = reminders.filter((reminder) => {
    if (filter === "Pending") {
      return !reminder.completed;
    }

    if (filter === "Completed") {
      return reminder.completed;
    }

    return true;
  });

  return (
    <div className="reminders-page">

      <h1>My Reminders ✿</h1>
      <p>Keep track of your important tasks and deadlines.</p>

      {/* Add Reminder Form */}
      <div className="note-form">

        <input
          type="text"
          placeholder="Reminder title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="datetime-local"
          value={dateTime}
          onChange={(e) => setDateTime(e.target.value)}
        />

        <button onClick={addReminder}>
          + Save Reminder
        </button>

      </div>

      {/* Reminder List */}
      <h2>Your Reminders</h2>

      {/* Filter Buttons */}
      <div className="reminder-filters">

        {["All", "Pending", "Completed"].map((item) => (

          <button
            key={item}
            className={filter === item ? "active-filter" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>

        ))}

      </div>

      <div className="notes-list">

        {filteredReminders.length === 0 ? (

          <div className="card">
            <h3>No {filter === "All" ? "" : filter.toLowerCase() + " "}reminders found ♡</h3>
            <p>
              {filter === "All"
                ? "Add your first reminder above!"
                : "Try selecting another filter."}
            </p>
          </div>

        ) : (

          filteredReminders.map((reminder) => (

            <div className="card" key={reminder.id}>

              {/* Status */}
              <span
                className={
                  reminder.completed
                    ? "status completed"
                    : "status pending"
                }
              >
                {reminder.completed ? "Completed" : "Pending"}
              </span>

              {/* Title */}
              <h3
                className={
                  reminder.completed ? "completed-title" : ""
                }
              >
                {reminder.title}
              </h3>

              {/* Description */}
              <p>{reminder.description}</p>

              {/* Date and Time */}
              <p>
                {reminder.reminderDateTime
                  ? new Date(
                      reminder.reminderDateTime
                    ).toLocaleString()
                  : "No date available"}
              </p>

              {/* Actions */}
              <div className="reminder-actions">

                <button
                  onClick={() => completeReminder(reminder)}
                >
                  {reminder.completed ? "Undo" : "Complete"}
                </button>

                <button
                  onClick={() => deleteReminder(reminder.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default Reminders;
