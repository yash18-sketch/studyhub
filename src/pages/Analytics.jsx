function Analytics() {
  // Mock data - baad me real tasks/hours se connect kar sakte ho
  const taskStats = { completed: 2, pending: 1 };
  const totalTasks = taskStats.completed + taskStats.pending;
  const completionPercent = Math.round((taskStats.completed / totalTasks) * 100);

  const weeklyHours = [
    { day: "Mon", hours: 2 },
    { day: "Tue", hours: 3.5 },
    { day: "Wed", hours: 1.5 },
    { day: "Thu", hours: 4 },
    { day: "Fri", hours: 2.5 },
    { day: "Sat", hours: 5 },
    { day: "Sun", hours: 3 },
  ];
  const maxHours = Math.max(...weeklyHours.map((d) => d.hours));

  // Donut chart math
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const completedOffset =
    circumference - (completionPercent / 100) * circumference;

  return (
    <main className="content">
      <h1 className="welcome-title">📊 Analytics</h1>
      <p className="welcome-subtitle">Track your study progress</p>

      <div className="analytics-grid">
        {/* Donut chart card */}
        <div className="analytics-card">
          <h3 className="analytics-card-title">Task Completion</h3>

          <div className="donut-wrap">
            <svg className="donut-chart" viewBox="0 0 180 180">
              <circle
                className="donut-bg"
                cx="90"
                cy="90"
                r={radius}
              />
              <circle
                className="donut-fill"
                cx="90"
                cy="90"
                r={radius}
                style={{
                  strokeDasharray: circumference,
                  strokeDashoffset: completedOffset,
                }}
              />
            </svg>
            <div className="donut-center">
              <span className="donut-percent">{completionPercent}%</span>
              <span className="donut-label">Completed</span>
            </div>
          </div>

          <div className="analytics-legend">
            <div className="legend-item">
              <span className="legend-dot dot-green"></span>
              Completed ({taskStats.completed})
            </div>
            <div className="legend-item">
              <span className="legend-dot dot-gray"></span>
              Pending ({taskStats.pending})
            </div>
          </div>
        </div>

        {/* Bar chart card */}
        <div className="analytics-card">
          <h3 className="analytics-card-title">Weekly Study Hours</h3>

          <div className="bar-chart">
            {weeklyHours.map((d) => (
              <div className="bar-col" key={d.day}>
                <div className="bar-value">{d.hours}h</div>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ height: `${(d.hours / maxHours) * 100}%` }}
                  ></div>
                </div>
                <div className="bar-day">{d.day}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary stats row */}
      <div className="summary-stats">
        <div className="summary-stat-card">
          <span className="summary-icon">🔥</span>
          <div>
            <p className="summary-value">21.5</p>
            <p className="summary-label">Total Hours This Week</p>
          </div>
        </div>
        <div className="summary-stat-card">
          <span className="summary-icon">✅</span>
          <div>
            <p className="summary-value">{completionPercent}%</p>
            <p className="summary-label">Task Completion Rate</p>
          </div>
        </div>
        <div className="summary-stat-card">
          <span className="summary-icon">⚡</span>
          <div>
            <p className="summary-value">5</p>
            <p className="summary-label">Day Study Streak</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Analytics;