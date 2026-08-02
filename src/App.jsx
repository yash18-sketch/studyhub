import { Routes, Route } from "react-router-dom";
import "./App.css";
import { useTheme } from "./context/ThemeContext";
import Sidebar from "./components/Sidebar";
import NamePopup from "./context/NamePopup";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Timetable from "./pages/Timetable";
import Notes from "./pages/Notes";
import Pomodoro from "./pages/Pomodoro";
import Analytics from "./pages/Analytics";

function App() {
  const { theme } = useTheme();

  return (
    <div className="app" data-theme={theme}>
      <NamePopup />
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/pomodoro" element={<Pomodoro />} />
        <Route path="/analytics" element={<Analytics />} />
      </Routes>
    </div>
  );
}

export default App;