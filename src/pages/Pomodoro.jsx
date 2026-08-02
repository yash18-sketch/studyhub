import { useState, useEffect, useRef } from "react";

function Pomodoro() {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus"); // focus or break
  const intervalRef = useRef(null);

  const totalSeconds = mode === "focus" ? 25 * 60 : 5 * 60;
  const currentSeconds = minutes * 60 + seconds;
  const progress = ((totalSeconds - currentSeconds) / totalSeconds) * 100;

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        if (seconds > 0) {
          setSeconds((s) => s - 1);
        } else if (minutes > 0) {
          setMinutes((m) => m - 1);
          setSeconds(59);
        } else {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          // Switch mode automatically
          if (mode === "focus") {
            setMode("break");
            setMinutes(5);
            setSeconds(0);
          } else {
            setMode("focus");
            setMinutes(25);
            setSeconds(0);
          }
        }
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning, seconds, minutes, mode]);

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setMinutes(mode === "focus" ? 25 : 5);
    setSeconds(0);
  };

  const switchMode = (newMode) => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setMode(newMode);
    setMinutes(newMode === "focus" ? 25 : 5);
    setSeconds(0);
  };

  const formatTime = (num) => String(num).padStart(2, "0");

  return (
    <main className="content">
      <h1 className="welcome-title">🍅 Pomodoro Timer</h1>
      <p className="welcome-subtitle">Stay focused with timed study sessions</p>

      <div className="pomodoro-card">
        <div className="pomodoro-tabs">
          <button
            className={mode === "focus" ? "tab active" : "tab"}
            onClick={() => switchMode("focus")}
          >
            Focus
          </button>
          <button
            className={mode === "break" ? "tab active" : "tab"}
            onClick={() => switchMode("break")}
          >
            Break
          </button>
        </div>

        <div className="timer-ring-wrap">
          <svg className="timer-ring" viewBox="0 0 200 200">
            <circle className="ring-bg" cx="100" cy="100" r="90" />
            <circle
              className="ring-fill"
              cx="100"
              cy="100"
              r="90"
              style={{
                strokeDasharray: 565.5,
                strokeDashoffset: 565.5 - (565.5 * progress) / 100,
              }}
            />
          </svg>
          <div className="timer-display">
            {formatTime(minutes)}:{formatTime(seconds)}
          </div>
        </div>

        <div className="pomodoro-controls">
          <button className="btn-secondary" onClick={resetTimer}>
            ↺ Reset
          </button>
          <button className="btn-primary" onClick={toggleTimer}>
            {isRunning ? "⏸ Pause" : "▶ Start"}
          </button>
        </div>

        <p className="pomodoro-label">
          {mode === "focus" ? "🎯 Focus Session" : "☕ Break Time"}
        </p>
      </div>
    </main>
  );
}

export default Pomodoro;