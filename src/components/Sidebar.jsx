import { useState } from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: "🏠", path: "/" },
    { name: "Tasks", icon: "✅", path: "/tasks" },
    { name: "Timetable", icon: "🗓️", path: "/timetable" },
    { name: "Notes", icon: "📝", path: "/notes" },
    { name: "Pomodoro", icon: "🍅", path: "/pomodoro" },
    { name: "Analytics", icon: "📊", path: "/analytics" },
  ];

  return (
    <>
      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {isOpen && (
        <div className="sidebar-overlay" onClick={() => setIsOpen(false)}></div>
      )}

      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <h2>📚 StudyHub</h2>
        <ul>
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setIsOpen(false)}
            >
              <li>
                <span>{item.icon}</span> {item.name}
              </li>
            </NavLink>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Sidebar;