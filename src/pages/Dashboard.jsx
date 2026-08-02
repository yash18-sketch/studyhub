import Navbar from "../components/Navbar";
import DashboardCard from "../components/DashboardCard";
import TaskList from "../components/TaskList";

function Dashboard() {
  return (
    <main className="content">
      <Navbar />

      <h1 className="welcome-title">
        👋 Good Morning, Yash
      </h1>

      <p className="welcome-subtitle">
        Stay productive and achieve your daily goals 🚀
      </p>

      <div className="cards">
        <DashboardCard title="TODAY'S TASKS" value="1 Pending" icon="✅" colorClass="icon-blue" />
        <DashboardCard title="STUDY HOURS" value="3.5 Hours" icon="⏱️" colorClass="icon-purple" />
        <DashboardCard title="UPCOMING DEADLINE" value="Java Assignment" icon="📌" colorClass="icon-orange" />
      </div>

      <TaskList />
    </main>
  );
}

export default Dashboard;