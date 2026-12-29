import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    let formErrors = {};

    if (name.trim() === "") {
      formErrors.name = "Name is required";
    } else if (name.trim().length < 3) {
      formErrors.name = "Name must be at least 3 characters";
    }

    if (email.trim() === "") {
      formErrors.email = "Email is required";
    } else if (!email.includes("@")) {
      formErrors.email = "Invalid email format";
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      alert("Form submitted successfully");
      setName("");
      setEmail("");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>React Form Validation</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <p style={{ color: "red" }}>{errors.name}</p>
        </div>

        <div>
          <label>Email:</label><br />
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <p style={{ color: "red" }}>{errors.email}</p>
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
