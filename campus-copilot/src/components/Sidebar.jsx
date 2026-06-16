import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>🎓 Copilot</h2>
      <Link to="/">Dashboard</Link>
      <Link to="/study">Study AI</Link>
      <Link to="/wellness">Wellness</Link>
      <Link to="/chatbot">Chatbot</Link>
      <Link to="/reminders">Reminders</Link>
    </div>
  );
}

