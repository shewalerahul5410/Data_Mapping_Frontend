import React from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Navigate to dashboard or page
    navigate("/dash");
  };

  // Inline styles for modern look
  const wrapperStyle = {
    background: "linear-gradient(135deg, #4e73df, #1cc88a)",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  };

  const cardStyle = {
    borderRadius: "20px",
    backgroundColor: "#ffffff",
    padding: "40px 30px",
    maxWidth: "400px",
    width: "100%",
    boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
    transition: "all 0.3s ease",
  };

  const brandTitleStyle = {
    fontWeight: "700",
    color: "#4e73df",
    letterSpacing: "1px",
    textAlign: "center",
    marginBottom: "10px",
  };

  const subTitleStyle = {
    color: "#6c757d",
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "0.9rem",
  };

  const inputStyle = {
    borderRadius: "12px",
    padding: "12px",
    transition: "all 0.3s ease",
  };

  const buttonStyle = {
    borderRadius: "30px",
    padding: "12px",
    fontWeight: "600",
    backgroundColor: "#4e73df",
    border: "none",
    width: "100%",
    marginTop: "10px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  const infoTextStyle = {
    textAlign: "center",
    marginTop: "20px",
    color: "#4e73df",
    fontSize: "0.85rem",
  };

  const smallTextStyle = {
    textAlign: "center",
    marginTop: "10px",
    color: "#6c757d",
    fontSize: "0.85rem",
  };

  return (
    <div style={wrapperStyle}>
      <div style={cardStyle} className="login-card">
        <div style={brandTitleStyle}>Data Mapping Pro</div>
        <div style={subTitleStyle}>
          Welcome! Please login to access the Data Mapping Management dashboard.
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="name@example.com"
              required
              style={inputStyle}
            />
            <label>Email Address</label>
          </div>

          <div className="form-floating mb-3">
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              required
              style={inputStyle}
            />
            <label>Password</label>
          </div>

          <button type="submit" style={buttonStyle}>
            Sign In
          </button>
        </form>

        <div style={smallTextStyle}>
          Forgot your password?{" "}
          <a href="#" style={{ color: "#1cc88a" }}>
            Reset
          </a>
        </div>

        <div style={infoTextStyle}>
          Manage your CSV, Excel, and database files with ease — Upload, filter,
          and visualize data dynamically.
        </div>
      </div>
    </div>
  );
}
