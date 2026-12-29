import React from "react";

function App() {
  const students = [
    { id: 1, name: "Rohan" },
    { id: 2, name: "Sneha" },
    { id: 3, name: "Amit" },
    { id: 4, name: "Priya" }
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h2>React List WITH key</h2>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
