import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function MoodChart() {
  const moodData = JSON.parse(localStorage.getItem("moodData") || "[]");

  const labels = moodData.map(d => d.date);
  const scores = moodData.map(d => d.score);

  const data = {
    labels,
    datasets: [
      {
        label: "Mood Level",
        data: scores,
        borderColor: "#6366f1",
        tension: 0.4
      }
    ]
  };

  return <Line data={data} />;
}
