function DashboardCard({ title, value, icon, colorClass }) {
  return (
    <div className="card">
      <div className={`card-icon ${colorClass}`}>{icon}</div>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

export default DashboardCard;