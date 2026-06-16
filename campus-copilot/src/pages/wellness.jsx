import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import Navbar from "../components/Navbar";

export default function Wellness() {
  const videoRef = useRef(null);
  const [mood, setMood] = useState("Detecting...");

  // 🔢 Emotion → Score mapping
  const moodScoreMap = {
    happy: 5,
    surprised: 4,
    neutral: 3,
    sad: 2,
    angry: 1,
    fearful: 2,
    disgusted: 1
  };

  useEffect(() => {
    const init = async () => {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      await faceapi.nets.faceExpressionNet.loadFromUri("/models");

      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;

      videoRef.current.onloadedmetadata = () => {
        videoRef.current.play();
        detectEmotion();
      };
    };

    init();
  }, []);

  const detectEmotion = () => {
    setInterval(async () => {
      if (!videoRef.current) return;

      const detections = await faceapi
        .detectSingleFace(
          videoRef.current,
          new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 })
        )
        .withFaceExpressions();

      if (detections && detections.expressions) {
        const expressions = detections.expressions;

        const currentMood = Object.keys(expressions).reduce((a, b) =>
          expressions[a] > expressions[b] ? a : b
        );

        setMood(currentMood);

        // 🔥 SAVE SCORE TO LOCAL STORAGE
        const score = moodScoreMap[currentMood] || 3;
        const today = new Date().toLocaleDateString();

        let moodData = JSON.parse(localStorage.getItem("moodData") || "[]");

        const existing = moodData.find(entry => entry.date === today);

        if (existing) {
          existing.score = score; // update today
        } else {
          moodData.push({ date: today, score });
        }

        localStorage.setItem("moodData", JSON.stringify(moodData));
      } else {
        setMood("No face detected");
      }
    }, 5000); // save every 5 sec
  };

  return (
    <div className="contentArea">
      <Navbar />
      <h2>🧠 AI Face Mood Detection</h2>

      <video
        ref={videoRef}
        autoPlay
        muted
        width="400"
        style={{ borderRadius: "10px", marginTop: "15px" }}
      />

      <h3>Detected Mood: {mood}</h3>
    </div>
  );
}
