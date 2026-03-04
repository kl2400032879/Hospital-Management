import React from "react";

function DoctorLogin({ setPage }) {
  return (
    <div className="login-container">

      <div className="login-box">

        <h2>Doctor Login</h2>
        <p className="login-subtitle">
          Access patient records and appointments
        </p>

        <input type="text" placeholder="Doctor ID" />
        <input type="password" placeholder="Password" />

        <button
          className="login-btn doctor-login-btn"
          onClick={() => setPage("doctorDashboard")}
        >
          Login
        </button>

        <p className="back-link" onClick={() => setPage("landing")}>
          ← Back to Home
        </p>

      </div>

    </div>
  );
}

export default DoctorLogin;