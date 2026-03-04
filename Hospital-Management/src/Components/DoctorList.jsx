import React from "react";

function DoctorList() {

  const doctors = [
    { name: "Dr. Sharma", specialization: "Cardiologist" },
    { name: "Dr. Mehta", specialization: "Dermatologist" },
    { name: "Dr. Rao", specialization: "Neurologist" }
  ];

  return (
    <div className="dashboard">

      <h1>Doctor List</h1>

      <table>

        <thead>
          <tr>
            <th>Name</th>
            <th>Specialization</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((doc, index) => (
            <tr key={index}>
              <td>{doc.name}</td>
              <td>{doc.specialization}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default DoctorList;