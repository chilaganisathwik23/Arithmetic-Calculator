import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const addNumbers = async () => {
    if (num1 === "" || num2 === "") {
      alert("Please enter both numbers.");
      return;
    }

    try {
      const response = await axios.post("http://127.0.0.1:8000/add", {
        num1: Number(num1),
        num2: Number(num2),
      });

      setResult(response.data.result);
    } catch (error) {
      alert("Error connecting to backend.");
      console.error(error);
    }
  };

  const resetFields = () => {
    setNum1("");
    setNum2("");
    setResult("");
  };

  return (
    <div className="container">
      <h1>Arithmetic Calculator</h1>

      <label>Enter First Number</label>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="Enter First Number"
      />

      <label>Enter Second Number</label>
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Enter Second Number"
      />

      <div className="buttons">
        <button onClick={addNumbers}>Add</button>
        <button onClick={resetFields}>Reset</button>
      </div>

      <label>Result</label>
      <input
        type="text"
        value={result}
        readOnly
        placeholder="Result"
      />
    </div>
  );
}

export default App;