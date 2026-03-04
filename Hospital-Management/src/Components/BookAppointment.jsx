import React from "react";

function BookAppointment() {
  return (
    <div className="dashboard">

      <h1>Book Appointment</h1>

      <div className="card">

        <input type="text" placeholder="Patient Name" />
        <input type="text" placeholder="Doctor Name" />
        <input type="date" />
        <input type="time" />

        <button className="patient-btn">
          Confirm Appointment
        </button>

      </div>

    </div>
  );
}

export default BookAppointment;