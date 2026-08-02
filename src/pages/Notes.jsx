import { useState } from "react";

function Notes() {
  const [notes, setNotes] = useState([
    { id: 1, title: "DBMS - Normalization", content: "1NF, 2NF, 3NF, BCNF concepts... remember functional dependency examples." },
    { id: 2, title: "Java OOP Basics", content: "Inheritance, Polymorphism, Encapsulation, Abstraction — 4 pillars." },
  ]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [showForm, setShowForm] = useState(false);

  const addNote = () => {
    if (title.trim() === "" || content.trim() === "") return;
    const note = { id: Date.now(), title, content };
    setNotes([note, ...notes]);
    setTitle("");
    setContent("");
    setShowForm(false);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  return (
    <main className="content">
      <h1 className="welcome-title">📝 Notes</h1>
      <p className="welcome-subtitle">All your study notes in one place</p>

      {!showForm ? (
        <button className="btn-primary add-note-btn" onClick={() => setShowForm(true)}>
          + New Note
        </button>
      ) : (
        <div className="note-form-card">
          <input
            type="text"
            className="add-task-input"
            placeholder="Note title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            className="note-textarea"
            placeholder="Write your note here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
          />
          <div className="note-form-actions">
            <button className="btn-secondary" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={addNote}>
              Save Note
            </button>
          </div>
        </div>
      )}

      <div className="notes-grid">
        {notes.length === 0 && (
          <p className="empty-state">No notes yet. Add one above 👆</p>
        )}
        {notes.map((note) => (
          <div key={note.id} className="note-card">
            <div className="note-card-header">
              <h3 className="note-title">{note.title}</h3>
              <span className="delete-btn" onClick={() => deleteNote(note.id)}>
                🗑️
              </span>
            </div>
            <p className="note-content">{note.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Notes;