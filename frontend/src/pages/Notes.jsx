
import React, { useEffect, useState } from "react";
import api from "../services/api";

function Notes() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchNotes = async () => {
    try {
      const response = await api.get("/notes");
      setNotes(response.data);
    } catch (error) {
      console.log("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add or update note
  const saveNote = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Please enter title and content");
      return;
    }

    try {
      if (editingId) {
        await api.put(`/notes/${editingId}`, {
          title,
          content
        });
        alert("Note updated successfully!");
      } else {
        await api.post("/notes", {
          title,
          content
        });
        alert("Note saved successfully!");
      }

      setTitle("");
      setContent("");
      setEditingId(null);
      fetchNotes();

    } catch (error) {
      console.log("Error saving note:", error);
      alert("Unable to save note");
    }
  };

  // Edit note
  const editNote = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
  };

  // Delete note
  const deleteNote = async (id) => {
    if (!window.confirm("Are you sure you want to delete this note?")) {
      return;
    }

    try {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.log("Error deleting note:", error);
      alert("Unable to delete note");
    }
  };

  // Search notes
  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="notes-page">

      <div className="page-heading">
        <h1>My Notes ✿</h1>
        <p>Capture your thoughts, ideas and everything important.</p>
      </div>

      {/* Note Form */}

      <div className="note-form">

        <h2>
          {editingId ? "Edit Your Note" : "Create a New Note"}
        </h2>

        <input
          type="text"
          placeholder="Give your note a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your thoughts here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button onClick={saveNote}>
          {editingId ? "Save Changes" : "+ Save Note"}
        </button>

        {editingId && (
          <button onClick={cancelEdit}>
            Cancel
          </button>
        )}

      </div>

      {/* Notes Heading */}

      <div className="page-heading">
        <h1 style={{ fontSize: "26px" }}>Your Notes</h1>
        <p>{notes.length} notes saved</p>
      </div>

      {/* Search */}

      <div className="note-search">
        <input
          type="text"
          placeholder="Search your notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Notes List */}

      <div className="notes-list">

        {filteredNotes.length === 0 ? (
          <div className="empty-state">
            <h2>
              {search ? "No matching notes ♡" : "No notes yet ♡"}
            </h2>
            <p>
              {search
                ? "Try searching with another keyword."
                : "Start writing your first note above!"}
            </p>
          </div>
        ) : (

          filteredNotes.map((note) => (

            <div className="note-card" key={note.id}>

              <h2>{note.title}</h2>

              <p>{note.content}</p>

              <div className="note-actions">

                <button onClick={() => editNote(note)}>
                  Edit Note
                </button>

                <button onClick={() => deleteNote(note.id)}>
                  Delete Note
                </button>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default Notes;
