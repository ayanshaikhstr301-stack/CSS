import React from "react";

function App() {
  const students = ["Rohan", "Sneha", "Amit", "Priya"];

  return (
    <div style={{ padding: "30px" }}>
      <h2>React List WITHOUT key</h2>

      <ul>
        {students.map((name) => (
          <li>{name}</li> /* No key - triggers console warning */
        ))}
      </ul>
    </div>
  );
}

export default App;
