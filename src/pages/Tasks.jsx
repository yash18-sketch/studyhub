
import { useState } from "react";

function Tasks() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Complete DSA", done: true },
    { id: 2, text: "Java Assignment", done: true },
    { id: 3, text: "Study DBMS", done: false },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    const task = {
      id: Date.now(),
      text: newTask,
      done: false,
    };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addTask();
  };

  const doneCount = tasks.filter((t) => t.done).length;
  const progress = tasks.length ? (doneCount / tasks.length) * 100 : 0;

  return (
    <main className="content">
      <h1 className="welcome-title">✅ Tasks</h1>
      <p className="welcome-subtitle">Manage all your tasks here</p>

      <div className="tasks-page-card">
        <div className="task-list-header">
          <span className="task-list-title">📝 All Tasks</span>
          <span className="task-count">{doneCount}/{tasks.length} done</span>
        </div>

        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="add-task-row">
          <input
            type="text"
            className="add-task-input"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn-primary" onClick={addTask}>
            + Add
          </button>
        </div>

        {tasks.length === 0 && (
          <p className="empty-state">No tasks yet. Add one above 👆</p>
        )}

        {tasks.map((task) => (
          <div key={task.id} className="task-item task-item-editable">
            <span
              className="check"
              onClick={() => toggleTask(task.id)}
            >
              {task.done ? "✅" : "⬜"}
            </span>
            <span
              className={task.done ? "task-text done-text" : "task-text"}
              onClick={() => toggleTask(task.id)}
            >
              {task.text}
            </span>
            <span
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              🗑️
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Tasks;