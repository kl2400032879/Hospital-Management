import React, { useState } from "react";
import "./App.css";

/* Landing Page */
import LandingPage from "./Components/LandingPage";

/* Login Pages */
import DoctorLogin from "./Components/DoctorLogin";
import PatientLogin from "./Components/PatientLogin";

/* Dashboards */
import DoctorDashboard from "./Components/DoctorDashboard";
import PatientDashboard from "./Components/PatientDashboard";

/* Patient Features */
import BookAppointment from "./Components/BookAppointment";
import MedicalRecords from "./Components/MedicalRecords";
import DoctorList from "./Components/DoctorList";

/* Optional */
import Navbar from "./Components/Navbar";
import AddPatient from "./Components/AddPatient";
import PatientList from "./Components/PatientList";

function App() {

  const [page, setPage] = useState("landing");

  /* Landing Page */
  if (page === "landing") {
    return <LandingPage setPage={setPage} />;
  }

  /* Login Pages */
  if (page === "doctorLogin") {
    return <DoctorLogin setPage={setPage} />;
  }

  if (page === "patientLogin") {
    return <PatientLogin setPage={setPage} />;
  }

  /* Doctor Dashboard */
  if (page === "doctorDashboard") {
    return (
      <>
        <Navbar />
        <DoctorDashboard setPage={setPage} />
      </>
    );
  }

  /* Patient Dashboard */
  if (page === "patientDashboard") {
    return (
      <>
        <Navbar />
        <PatientDashboard setPage={setPage} />
      </>
    );
  }

  /* Patient Pages */

  if (page === "bookAppointment") {
    return (
      <>
        <Navbar />
        <BookAppointment setPage={setPage} />
      </>
    );
  }

  if (page === "medicalRecords") {
    return (
      <>
        <Navbar />
        <MedicalRecords setPage={setPage} />
      </>
    );
  }

  if (page === "doctorList") {
    return (
      <>
        <Navbar />
        <DoctorList setPage={setPage} />
      </>
    );
  }

  /* Doctor Pages */

  if (page === "addPatient") {
    return (
      <>
        <Navbar />
        <AddPatient setPage={setPage} />
      </>
    );
  }

  if (page === "patientList") {
    return (
      <>
        <Navbar />
        <PatientList setPage={setPage} />
      </>
    );
  }

  return null;
}

export default App;