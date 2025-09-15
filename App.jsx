import React, { useState } from "react";
import IDForm from "./components/IDForm";
import IDCard from "./components/IDCard";
import "./index.css";

function App() {
  const [employee, setEmployee] = useState(null);

  return (
    <div className="app">
      <h1>Company ID Card Generator</h1>
      <div className="container">
        <IDForm setEmployee={setEmployee} />
        {employee && <IDCard employee={employee} />}
      </div>
    </div>
  );
}

export default App;