import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Demo login check
    if (email === "student@campus.com" && password === "1234") {
      localStorage.setItem("loggedIn", "true");
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="loginPage">
      <form className="loginCard" onSubmit={handleLogin}>
        <h2>🎓 AI Campus Copilot</h2>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
        <p className="demoText">Demo: student@campus.com / 1234</p>
      </form>
    </div>
  );
}
