import React, { useState } from "react";

function App() {

  // states
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState(false);

  // handle input A
  function onA(e) {
    setA(e.target.value);
  }

  // handle input B
  function onB(e) {
    setB(e.target.value);
  }

  // compute A + B
  function compute() {

    if (isNaN(a) || isNaN(b) || a === "" || b === "") {
      setResult("Invalid number");
      setError(true);
    } else {
      const sum = Number(a) + Number(b);
      setResult(sum);
      setError(false);
    }

  }

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input onKeyUp={onA} />

      <label>B =</label>
      <input onKeyUp={onB} />

      <label>A + B =</label>

      <input
        value={result}
        style={{ color: error ? "red" : "black" }}
        disabled
      />

      <button onClick={compute}>Compute</button>
    </main>
  );
}

export default App;