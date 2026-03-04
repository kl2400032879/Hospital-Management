import React from "react";

function PatientLogin({ setPage }) {
  return (
    <div className="login-container">

      <div className="login-box">

        <h2>Patient Login</h2>
        <p className="login-subtitle">
          View appointments and medical records
        </p>

        <input type="text" placeholder="Patient ID" />
        <input type="password" placeholder="Password" />

        <button
          className="login-btn patient-login-btn"
          onClick={() => setPage("patientDashboard")}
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

export default PatientLogin;