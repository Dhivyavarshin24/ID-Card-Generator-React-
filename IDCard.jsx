import React from "react";

function IDCard({ employee }) {
  return (
    <div className="id-card">
      <div className="header">My Company Pvt. Ltd.</div>
      <div className="photo">
        {employee.photo ? <img src={employee.photo} alt="employee" /> : <div>No Photo</div>}
      </div>
      <div className="details">
        <h2>{employee.name}</h2>
        <p><b>ID:</b> {employee.empId}</p>
        <p><b>Department:</b> {employee.department}</p>
        <p><b>Role:</b> {employee.role}</p>
      </div>
    </div>
  );
}

export default IDCard;