import { useState } from "react";
import Navbar from "../components/Navbar";

export default function Reminders() {
  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task || !date) return;
    setTasks([...tasks, { task, date }]);
    setTask("");
    setDate("");
  };

  const getStatus = (d) => {
    const diff = (new Date(d) - new Date()) / (1000 * 60 * 60 * 24);
    if (diff <= 1) return "urgent";
    if (diff <= 3) return "soon";
    return "normal";
  };

  return (
    <div className="contentArea">
      <Navbar />
      <h2>🔔 Smart Reminders</h2>

      <div className="reminderInput">
        <input
          placeholder="Task name"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="taskList">
        {tasks.map((t, i) => (
          <div key={i} className={`taskCard ${getStatus(t.date)}`}>
            <h4>{t.task}</h4>
            <p>Deadline: {t.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
