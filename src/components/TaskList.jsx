
import { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([
    { text: "Complete DSA", done: true },
    { text: "Java Assignment", done: true },
    { text: "Study DBMS", done: false },
  ]);

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const doneCount = tasks.filter((t) => t.done).length;
  const progress = (doneCount / tasks.length) * 100;

  return (
    <div className="task-list-card">
      <div className="task-list-header">
        <span className="task-list-title">📝 My Tasks</span>
        <span className="task-count">{doneCount}/{tasks.length} done</span>
      </div>

      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
      </div>

      {tasks.map((task, index) => (
        <div key={index} className="task-item" onClick={() => toggleTask(index)}>
          <span className="check">{task.done ? "✅" : "⬜"}</span>
          <span className={task.done ? "task-text done-text" : "task-text"}>
            {task.text}
          </span>
        </div>
      ))}
    </div>
  );
}

export default TaskList;