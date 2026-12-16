import React, { useEffect, useState } from "react";
import AdminNavbar from "./Navbar";

const Dashboard = () => {
  const [stats, setStats] = useState({ phones: 0, users: 0, feedbacks: 0 });

  useEffect(() => {
    const fetchData = async () => {
      const phones = await fetch("https://phoneguru-backend-65ab.onrender.com/api/phones").then(res => res.json());
      const users = await fetch("https://phoneguru-backend-65ab.onrender.com/api/users").then(res => res.json());
      const feedbacks = await fetch("https://phoneguru-backend-65ab.onrender.com/api/feedbacks").then(res => res.json());
      setStats({ phones: phones.length, users: users.length, feedbacks: feedbacks.length });
    };
    fetchData();
  }, []);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f5f7fa", minHeight: "100vh" }}>
      <AdminNavbar />

      <div style={{ maxWidth: "1200px", margin: "20px auto", padding: "20px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>📊 Admin Dashboard</h2>

        <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
          {/* Phones Card */}
          <div style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            width: "250px",
            textAlign: "center"
          }}>
            <h3 style={{ color: "#4CAF50" }}>📱 Phones</h3>
            <p style={{ fontSize: "32px", fontWeight: "bold", margin: "10px 0" }}>{stats.phones}</p>
          </div>

          {/* Users Card */}
          <div style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            width: "250px",
            textAlign: "center"
          }}>
            <h3 style={{ color: "#2196F3" }}>👤 Users</h3>
            <p style={{ fontSize: "32px", fontWeight: "bold", margin: "10px 0" }}>{stats.users}</p>
          </div>

          {/* Feedbacks Card */}
          <div style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            width: "250px",
            textAlign: "center"
          }}>
            <h3 style={{ color: "#FF9800" }}>✍️ Feedbacks</h3>
            <p style={{ fontSize: "32px", fontWeight: "bold", margin: "10px 0" }}>{stats.feedbacks}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
