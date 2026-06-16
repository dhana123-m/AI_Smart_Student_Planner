import { useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

export default function Chatbot() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = async () => {
    if (!question) return;

    const newMessages = [...messages, { role: "user", text: question }];
    setMessages(newMessages);

    const res = await axios.post("http://localhost:5000/api/chat", { question });

    setMessages([...newMessages, { role: "ai", text: res.data.reply }]);
    setQuestion("");
  };

  return (
    <div className="contentArea">
      <Navbar />
      <h2>🤖 AI Doubt Chatbot</h2>

      <div className="chatBox">
        {messages.map((msg, i) => (
          <div key={i} className={msg.role === "user" ? "userMsg" : "aiMsg"}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chatInput">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask your doubt..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
