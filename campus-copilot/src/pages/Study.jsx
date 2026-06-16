import { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

export default function Study() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");

  const handleSummarize = async () => {
    const res = await axios.post("http://localhost:5000/api/summarize", { text });
    setSummary(res.data.summary);
  };

  return (
    <div className="contentArea">
      <Navbar />
      <h2>📚 AI Study Assistant</h2>

      <textarea
        placeholder="Paste lecture text or notes..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="inputBox"
      />

      <button onClick={handleSummarize} className="btnPrimary">
        Generate Summary
      </button>

      {summary && (
        <div className="resultBox">
          <h3>AI Summary</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

const handleSummarize = async () => {
  console.log("Button clicked");
  console.log("Sending text:", text);

  try {
    const res = await axios.post("http://localhost:5000/api/summarize", { text });
    console.log("Response:", res.data);
    setSummary(res.data.summary);
  } catch (err) {
    console.error("Error:", err);
    alert("Error connecting to AI server");
  }
};
