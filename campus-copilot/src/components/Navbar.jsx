export default function Navbar() {
  return (
    <div className="navbar">
      <h3>AI Campus Life Copilot</h3>
      <div>👤 Student</div>
    </div>
  );
}

const logout = () => {
  localStorage.removeItem("loggedIn");
  window.location.reload();
};

<button onClick={logout}>Logout</button>
