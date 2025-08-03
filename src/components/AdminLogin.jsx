import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./AdminLogin.module.css";

const AdminLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Directly redirect to admin panel (dummy behavior)
    navigate("/admin");
  };

  return (
    <div
      className={`${styles.loginWrapper} d-flex justify-content-center align-items-center`}
    >
      <div className={`shadow p-5 bg-white rounded ${styles.loginCard}`}>
        <h2 className="text-center mb-4 text-primary">Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="form-control mb-3"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="form-control mb-3"
            required
          />
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
