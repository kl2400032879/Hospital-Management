import React from "react";

function PatientDashboard({ setPage }) {

  return (
    <div className="dashboard">

      <h1>Patient Dashboard</h1>

      <div className="dashboard-cards">

        <div
          className="card"
          onClick={() => setPage("bookAppointment")}
        >
          <h3>Book Appointment</h3>
        </div>

        <div
          className="card"
          onClick={() => setPage("medicalRecords")}
        >
          <h3>Medical Records</h3>
        </div>

        <div
          className="card"
          onClick={() => setPage("doctorList")}
        >
          <h3>Doctor List</h3>
        </div>

      </div>

    </div>
  );
}

export default PatientDashboard;