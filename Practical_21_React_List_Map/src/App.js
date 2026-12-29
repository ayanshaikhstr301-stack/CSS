import React from "react";

function App() {
  // Array of data
  const students = ["Anand", "Rohan", "Sneha", "Amit", "Priya"];

  return (
    <div style={{ padding: "30px" }}>
      <h2>Rendering List using map() in React</h2>

      <ul>
        {students.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
