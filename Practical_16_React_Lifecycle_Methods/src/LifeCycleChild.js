import React, { useEffect } from "react";

function LifeCycleChild({ sendData }) {
  // Component Mounted & Unmounted
  useEffect(() => {
    console.log("Component Mounted");

    return () => {
      console.log("Component Unmounted");
    };
  }, []);

  return (
    <div>
      <h3>Child Component</h3>
      <button onClick={sendData}>
        Send Data to Parent
      </button>
    </div>
  );
}

export default LifeCycleChild;
