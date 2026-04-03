import React, { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [results, setResults] = useState(null);

  const calculate = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      alert("Please enter valid numbers!");
      return;
    }

    setResults({
      addition: n1 + n2,
      subtraction: n1 - n2,
      multiplication: n1 * n2,
      division: n2 !== 0 ? n1 / n2 : "Cannot divide by zero",
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Part 4: Simple Calculator</h1>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Number 1"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Number 2"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>

      <button onClick={calculate}>Calculate</button>

      {results && (
        <div style={{ marginTop: "20px" }}>
          <p>Addition = {results.addition}</p>
          <p>Subtraction = {results.subtraction}</p>
          <p>Multiplication = {results.multiplication}</p>
          <p>Division = {results.division}</p>
        </div>
      )}
    </div>
  );
}

export default Calculator;