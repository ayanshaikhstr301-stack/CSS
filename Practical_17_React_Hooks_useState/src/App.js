import React, { useState } from "react";

function App() {
  // State declaration
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: "30px" }}>
      <h2>React useState Hook Example</h2>

      <h3>Count Value: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)} style={{ marginLeft: "10px" }}>
        Decrement
      </button>

      <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default App;
