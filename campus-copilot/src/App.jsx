import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Study from "./pages/Study";
import Chatbot from "./pages/Chatbot";
import Reminders from "./pages/Reminders";
import Wellness from "./pages/Wellness";
import Login from "./pages/Login";

function PrivateRoute({ children }) {
  return localStorage.getItem("loggedIn") === "true"
    ? children
    : <Login />;
}

function Layout() {
  const location = useLocation();

  // Hide sidebar on login page
  const hideSidebar = location.pathname === "/login";

  return (
    <div className="appLayout">
      {!hideSidebar && <Sidebar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/study" element={<PrivateRoute><Study /></PrivateRoute>} />
        <Route path="/chatbot" element={<PrivateRoute><Chatbot /></PrivateRoute>} />
        <Route path="/reminders" element={<PrivateRoute><Reminders /></PrivateRoute>} />
        <Route path="/wellness" element={<PrivateRoute><Wellness /></PrivateRoute>} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
