import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/ProfilePage.css';

const ProfilePage = ({ handleLogout }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get logged-in user's email from localStorage (set after login)
    const email = localStorage.getItem("userEmail");
    if (!email) {
      setLoading(false);
      setUser(null);
      return;
    }
    fetch("https://phoneguru-backend-65ab.onrender.com/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
      credentials: "include"
    })
      .then(res => {
        if (!res.ok) throw new Error("Not logged in");
        return res.json();
      })
      .then(data => {
        setUser(data.user);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        setUser(null);
      });
  }, []);

  const onLogout = () => {
    handleLogout && handleLogout();
    localStorage.removeItem("userEmail");
    navigate('/');
  };

  if (loading) {
    return <div className="profile-container"><p>Loading...</p></div>;
  }

  if (!user) {
    return (
      <div className="profile-container">
        <p style={{ color: "red" }}>You are not logged in.</p>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  return (
    <div>
      <header>
        <nav>
          <div><strong>📱 PhoneGuru</strong></div>
          <div>
            <Link to="/">🏠 Home</Link>
            <Link to="/search">🔍 Search</Link>
            <Link to="/phonecompare">phonecompare</Link>
            <Link to="/login">🔑 Login</Link>
            <Link to="/feedback">✍️ Feedback</Link>
            <Link to="/profile">Profile</Link>
          </div>
        </nav>
      </header>

      <div className="profile-container">
        <div className="profile-header">
          <div className="profile-pic">👤</div>
          <h2>Welcome, {user.fullname} 👋</h2>
        </div>

        <div className="profile-info">
          <p><strong>👤 Full Name:</strong> {user.fullname}</p>
          <p><strong>📧 Email:</strong> {user.email}</p>
          <p><strong>👤 Username:</strong> {user.username}</p>
          <p><strong>📱 Phone:</strong> {user.phone || "-"}</p>
          <p><strong>🏠 Address:</strong> {user.address || "-"}</p>
          <p><strong>🗓️ Created At:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleString() : "-"}</p>
        </div>

        <div className="profile-buttons">
          <button onClick={onLogout}>Logout 🚪</button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;