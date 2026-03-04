import React from "react";

function LandingPage({ setPage }) {
  return (
    <div className="landing-container">

      <div className="landing-content">

        <h1 className="landing-title">
          Hospital Management System
        </h1>

        <p className="landing-subtitle">
          Smart healthcare management for doctors and patients
        </p>

        <div className="login-cards">

          <div className="login-card">
            <h2>Doctor Portal</h2>
            <p>Manage appointments and patient records</p>

            <button
              className="doctor-btn"
              onClick={() => setPage("doctorLogin")}
            >
              Doctor Login
            </button>
          </div>

          <div className="login-card">
            <h2>Patient Portal</h2>
            <p>Book appointments and view medical records</p>

            <button
              className="patient-btn"
              onClick={() => setPage("patientLogin")}
            >
              Patient Login
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default LandingPage;