import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function LoginPage({ setIsLoggedIn, setIsAdmin }) { // <-- setIsAdmin prop add kiya
  const [role, setRole] = useState("user"); // default = user
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("https://phoneguru-backend-65ab.onrender.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, username, password, role })
      });
      const data = await res.json();

      if (res.ok) {
        setIsLoggedIn(true);
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", role);

        if (role === "user") {
          // 👇 backend response se email lo, direct input se nahi
          localStorage.setItem("userEmail", data.user.email); // <-- yahi sahi hai!
          setIsAdmin && setIsAdmin(false);
          navigate("/search");
        } else {
          setIsAdmin && setIsAdmin(true);
          navigate("/admin/dashboard");
        }
      } else {
        // error handle karo
        alert(data.error || "Login failed");
      }
    } catch (err) {
      alert("Network error");
    }
  };

  return (
    <>
      {/* Navbar */}
      <header>
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px 20px",
            background: "#f0f0f0"
          }}
        >
          <div>
            <strong>📱 PhoneGuru</strong>
          </div>
          <div style={{ display: "flex", gap: "15px" }}>
            <Link to="/">🏠 Home</Link>
            <Link to="/search">🔍 Search</Link>
            <Link to="/phonecompare">📊 Phone Compare</Link>
            <Link to="/login">🔑 Login</Link>
            <Link to="/feedback">✍️ Feedback</Link>
            <Link to="/profile">👤 Profile</Link>
          </div>
        </nav>
      </header>

      {/* Login Form */}
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h2>🔑 Login Page</h2>

        {/* Role selection dropdown */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ padding: "8px", fontSize: "16px" }}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>

        <br />
        <br />

        {/* User fields */}
        {role === "user" && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br />
            <br />
          </>
        )}

        {/* Admin fields */}
        {role === "admin" && (
          <>
            <input
              type="text"
              placeholder="Admin Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <br />
            <br />
          </>
        )}

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />

        {/* Button */}
        <button onClick={handleLogin}>Login</button>
        <p>
          No account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </>
  );
}

export default LoginPage;
