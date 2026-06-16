const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/summarize", async (req, res) => {
  const { text } = req.body;

  try {
    const response = await axios.post(
      "https://router.huggingface.co/hf-inference/models/facebook/bart-large-cnn",
      { inputs: text },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    res.json({ summary: response.data[0].summary_text });

  } catch (error) {
    console.log("HF ERROR:", error.response?.data || error.message);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));

app.post("/api/chat", async (req, res) => {
  const { question } = req.body;

  try {
    const response = await axios.post(
      "https://api.cohere.ai/v2/chat",
      {
        model: "command-r7b-12-2024",
        messages: [
          { role: "user", content: question }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.COHERE_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log("COHERE RESPONSE:", response.data);

    const reply = response.data.message?.content?.[0]?.text || "No response";

    res.json({ reply });

  } catch (error) {
    console.log("CHAT ERROR FULL:", error.response?.data || error.message);
    res.status(500).json({ error: "Chatbot failed" });
  }
});

app.post("/api/wellness", async (req, res) => {
  const { mood } = req.body;

  try {
    const response = await axios.post(
      "https://api.cohere.ai/v2/chat",
      {
        model: "command-r7b-12-2024",
        messages: [
          {
            role: "user",
            content: `A student is feeling ${mood}. Give short supportive wellness advice.`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.COHERE_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const advice = response.data.message.content[0].text;
    res.json({ advice });

  } catch (error) {
    console.log(error.response?.data || error.message);
    res.status(500).json({ error: "Wellness AI failed" });
  }
});
