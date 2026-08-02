import { useState } from "react";

function Timetable() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const timeSlots = [
    "9:00 - 10:00",
    "10:00 - 11:00",
    "11:00 - 12:00",
    "12:00 - 1:00",
    "2:00 - 3:00",
    "3:00 - 4:00",
  ];

  const [schedule, setSchedule] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    day: "Mon",
    time: timeSlots[0],
    subject: "",
    type: "class",
  });

  const addClass = () => {
    if (form.subject.trim() === "") return;
    const key = `${form.day}-${form.time}`;
    setSchedule({
      ...schedule,
      [key]: { subject: form.subject, type: form.type },
    });
    setForm({ ...form, subject: "" });
    setShowForm(false);
  };

  const removeClass = (day, time) => {
    const key = `${day}-${time}`;
    const updated = { ...schedule };
    delete updated[key];
    setSchedule(updated);
  };

  const getCell = (day, time) => schedule[`${day}-${time}`];

  return (
    <main className="content">
      <h1 className="welcome-title">🗓️ Timetable</h1>
      <p className="welcome-subtitle">Your weekly class schedule</p>

      {!showForm ? (
        <button className="btn-primary add-note-btn" onClick={() => setShowForm(true)}>
          + Add Class
        </button>
      ) : (
        <div className="note-form-card tt-form">
          <div className="tt-form-row">
            <select
              className="add-task-input"
              value={form.day}
              onChange={(e) => setForm({ ...form, day: e.target.value })}
            >
              {days.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>

            <select
              className="add-task-input"
              value={form.time}
              onChange={(e) => setForm({ ...form, time: e.target.value })}
            >
              {timeSlots.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <input
            type="text"
            className="add-task-input"
            placeholder="Subject name (e.g. DSA, Java Lab)"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />

          <div className="tt-form-row">
            <select
              className="add-task-input"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="class">Class</option>
              <option value="lab">Lab</option>
              <option value="urgent">Urgent / Project</option>
            </select>
          </div>

          <div className="note-form-actions">
            <button className="btn-secondary" onClick={() => setShowForm(false)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={addClass}>
              Add
            </button>
          </div>
        </div>
      )}

      <div className="timetable-card">
        <div className="timetable-scroll">
          <table className="timetable-grid">
            <thead>
              <tr>
                <th className="time-col">Time</th>
                {days.map((day) => (
                  <th key={day}>{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((slot) => (
                <tr key={slot}>
                  <td className="time-col">{slot}</td>
                  {days.map((day) => {
                    const cell = getCell(day, slot);
                    return (
                      <td key={day}>
                        {cell ? (
                          <div
                            className={`tt-cell tt-${cell.type}`}
                            onClick={() => removeClass(day, slot)}
                            title="Click to remove"
                          >
                            {cell.subject}
                          </div>
                        ) : (
                          <div className="tt-cell tt-empty"></div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="tt-legend">
        <div className="legend-item">
          <span className="legend-dot dot-green"></span> Class
        </div>
        <div className="legend-item">
          <span className="legend-dot dot-cyan"></span> Lab
        </div>
        <div className="legend-item">
          <span className="legend-dot dot-red"></span> Urgent / Project
        </div>
      </div>
    </main>
  );
}

export default Timetable;