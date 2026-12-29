import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");

  return (
    <div style={{ padding: "30px" }}>
      <h2>Real-Time React Form</h2>

      <form>
        <label>Name:</label><br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /><br /><br />

        <label>Email:</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        /><br /><br />

        <label>Course:</label><br />
        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        >
          <option value="">Select</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="React">React</option>
        </select>
      </form>

      <hr />

      <h3>Live Preview</h3>
      <p><b>Name:</b> {name}</p>
      <p><b>Email:</b> {email}</p>
      <p><b>Course:</b> {course}</p>
    </div>
  );
}

export default App;
