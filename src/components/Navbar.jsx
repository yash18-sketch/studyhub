import { useTheme } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="navbar">
      <input className="search" type="text" placeholder="🔍 Search anything..." />
      <div className="profile">
        <span className="theme-toggle" onClick={toggleTheme}>
          {theme === "dark" ? "☀️" : "🌙"}
        </span>
        <span className="bell">🔔</span>
        <div className="avatar">Y</div>
      </div>
    </div>
  );
}

export default Navbar;