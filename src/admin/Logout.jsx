import React from "react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "./Navbar";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin"); // clear session
    navigate("/admin/login");
  };

  return (
    <div>
      <AdminNavbar />
      <h2>Logout</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Logout;
