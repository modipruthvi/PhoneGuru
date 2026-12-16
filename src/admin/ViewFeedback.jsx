import React, { useEffect, useState } from "react";
import AdminNavbar from "./Navbar";

const ViewFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://phoneguru-backend-65ab.onrender.com/api/feedbacks")
      .then(res => {
        if (!res.ok) throw new Error("API Error");
        return res.json();
      })
      .then(data => setFeedbacks(data))
      .catch(() => setError("Failed to load feedbacks"));
  }, []);

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f5f7fa", minHeight: "100vh" }}>
      <AdminNavbar />

      <div style={{
        maxWidth: "1000px",
        margin: "40px auto",
        padding: "25px",
        background: "#fff",
        borderRadius: "15px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#333", fontSize: "28px" }}>
          ✍️ View Feedback
        </h2>

        {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "700px" }}>
            <thead>
              <tr style={{ backgroundColor: "#4CAF50", color: "#fff", textTransform: "uppercase" }}>
                <th style={{ padding: "14px", border: "1px solid #ddd" }}>User</th>
                <th style={{ padding: "14px", border: "1px solid #ddd" }}>Feedback</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((f, idx) => (
                <tr
                  key={f._id}
                  style={{
                    textAlign: "left",
                    backgroundColor: idx % 2 === 0 ? "#f9f9f9" : "#fff",
                    transition: "background-color 0.3s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#e6f7ff"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "#f9f9f9" : "#fff"}
                >
                  <td style={{ padding: "12px", fontWeight: "bold" }}>{f.user}</td>
                  <td style={{ padding: "12px" }}>{f.message}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {feedbacks.length === 0 && <p style={{ textAlign: "center", marginTop: "20px", color: "#777" }}>No feedbacks found.</p>}
      </div>
    </div>
  );
};

export default ViewFeedback;
