import React, { useState, useEffect } from "react";

function App() {
  const [studentName, setStudentName] = useState("");
  const courseName = "Frontend Development";
  const year = 2026;

  useEffect(() => {
    if (studentName) {
      console.log(`Welcome ${studentName} to the ${courseName} course (${year}).`);
    }
  }, [studentName, courseName, year]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Part 1: JavaScript Basics</h1>
      <h2>Enter your name </h2>

      <input
        type="text"
        placeholder="Your name"
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
      />

      <p>
        Welcome {studentName || "..."} to the {courseName} course ({year})
      </p>
    </div>
  );
}

export default App;