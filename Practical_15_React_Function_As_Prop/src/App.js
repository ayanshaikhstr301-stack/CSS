import React from "react";
import Child from "./Child";

function App() {
  const showMessage = () => {
    alert("Hello from Parent Component!");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Passing Function as Prop Example</h2>
      <Child sendMessage={showMessage} />
    </div>
  );
}

export default App;
