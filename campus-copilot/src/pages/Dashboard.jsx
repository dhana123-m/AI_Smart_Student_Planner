import Navbar from "../components/Navbar";
import Cards from "../components/Cards";
import MoodChart from "../components/MoodChart";

export default function Dashboard() {
  return (
    <div className="contentArea">
      <Navbar />
      <h2>Welcome back 👋</h2>
      <p>Your AI assistant for campus life.</p>

      <Cards />

      <div className="chartCard">
        <h3>Weekly Mood Analytics</h3>
        <MoodChart key="moodChart" />
      </div>
    </div>
  );
}
