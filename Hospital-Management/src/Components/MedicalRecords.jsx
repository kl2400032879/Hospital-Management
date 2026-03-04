import React from "react";

function MedicalRecords() {

  const records = [
    { doctor: "Dr. Sharma", disease: "Fever", date: "12-03-2026" },
    { doctor: "Dr. Mehta", disease: "Cold", date: "05-02-2026" }
  ];

  return (
    <div className="dashboard">

      <h1>Medical Records</h1>

      <table>

        <thead>
          <tr>
            <th>Doctor</th>
            <th>Disease</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {records.map((r, index) => (
            <tr key={index}>
              <td>{r.doctor}</td>
              <td>{r.disease}</td>
              <td>{r.date}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default MedicalRecords;