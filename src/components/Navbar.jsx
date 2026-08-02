import { useTheme } from "../context/ThemeContext";
import { useUser } from "../context/UserContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { userName } = useUser();

  const initial = userName ? userName.charAt(0).toUpperCase() : "?";

  return (
    <div className="navbar">
      <input className="search" type="text" placeholder="🔍 Search anything..." />
      <div className="profile">
        <span className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </span>
        <span className="bell">🔔</span>
        <div className="avatar">{initial}</div>
      </div>
    </div>
  );
}

export default Navbar;