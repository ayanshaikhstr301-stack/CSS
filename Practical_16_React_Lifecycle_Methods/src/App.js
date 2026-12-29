import React, { useState, useEffect } from "react";
import LifeCycleChild from "./LifeCycleChild";

function App() {
  const [show, setShow] = useState(true);

  const parentFunction = () => {
    alert("Function called from Child Component");
  };

  // Component Updated
  useEffect(() => {
    console.log("Component Updated");
  });

  return (
    <div style={{ padding: "30px" }}>
      <h2>React Lifecycle Example</h2>

      <button onClick={() => setShow(!show)}>
        Toggle Child Component
      </button>

      <br /><br />

      {show && <LifeCycleChild sendData={parentFunction} />}
    </div>
  );
}

export default App;
