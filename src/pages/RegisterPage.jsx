import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: ""
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Basic validation
    if (!formData.fullName || !formData.email || !formData.username || !formData.password || !formData.confirmPassword) {
      setError("⚠️ Please fill all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("⚠️ Password and Confirm Password do not match.");
      return;
    }

    try {
      // ✅ Send request to backend
      const res = await fetch("https://phoneguru-backend-65ab.onrender.com/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Registration successful! Please login now.");
        navigate("/login");
      } else {
        // ✅ Display exact backend error (duplicate email etc.)
        setError(data.error || "⚠️ Unknown error occurred");
      }
    } catch (err) {
      console.error("Register error:", err);
      setError("⚠️ Server error. Please check backend or MongoDB connection.");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px", background: "#fff" }}>
      <h2 style={{ textAlign: "center" }}>📝 User Registration</h2>

      {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} required />
        <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange}></textarea>

        <button type="submit" style={{ marginTop: "10px", background: "#007bff", color: "#fff", padding: "10px", width: "100%", border: "none", borderRadius: "5px" }}>
          Register
        </button>
      </form>
    </div>
  );
}

export default RegisterPage;
