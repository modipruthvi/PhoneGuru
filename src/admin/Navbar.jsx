import React from "react";
import { Link, useNavigate } from "react-router-dom";

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: 500,
  padding: "7px 14px",
  borderRadius: "6px",
  transition: "background 0.2s, color 0.2s",
  display: "inline-block"
};

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  // Custom hover effect using inline style and onMouseEnter/onMouseLeave
  const [hovered, setHovered] = React.useState("");

  const navLinks = [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/add-phone", label: "Add Phone" },
    { to: "/admin/view-phones", label: "View Phones" },
    { to: "/admin/view-users", label: "View Users" },
    { to: "/admin/view-feedback", label: "View Feedback" }
  ];

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 32px",
        background: "linear-gradient(90deg, #232526 0%, #414345 100%)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        minHeight: "60px",
        marginBottom: "32px",
        borderRadius: "0 0 12px 12px"
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span
          style={{
            fontSize: "2rem",
            color: "#00e676",
            fontWeight: "bold",
            letterSpacing: "2px"
          }}
        >
          📱
        </span>
        <span
          style={{
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1.3rem",
            letterSpacing: "1px"
          }}
        >
          PhoneGuru <span style={{ color: "#00e676" }}>Admin</span>
        </span>
      </div>
      <div style={{ display: "flex", gap: "18px", alignItems: "center" }}>
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            style={{
              ...linkStyle,
              background: hovered === link.to ? "#00e676" : "transparent",
              color: hovered === link.to ? "#232526" : "#fff"
            }}
            onMouseEnter={() => setHovered(link.to)}
            onMouseLeave={() => setHovered("")}
          >
            {link.label}
          </Link>
        ))}
        <button
          onClick={handleLogout}
          style={{
            background: "linear-gradient(90deg, #ff512f 0%, #dd2476 100%)",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "7px 18px",
            fontWeight: 600,
            cursor: "pointer",
            marginLeft: "10px",
            boxShadow: "0 2px 8px rgba(255,81,47,0.08)",
            transition: "background 0.2s"
          }}
          onMouseEnter={e => (e.target.style.background = "#ff1744")}
          onMouseLeave={e => (e.target.style.background = "linear-gradient(90deg, #ff512f 0%, #dd2476 100%)")}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;