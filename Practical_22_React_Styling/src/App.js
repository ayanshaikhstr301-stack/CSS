import React from "react";
import "./style.css";
import styles from "./box.module.css";

function App() {
  const inlineStyle = {
    backgroundColor: "orange",
    color: "white",
    padding: "15px",
    textAlign: "center",
    borderRadius: "8px"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={inlineStyle}>
        Inline Styling
      </h2>

      <h2 className="external-box">
        External CSS Styling
      </h2>

      <h2 className={styles.moduleBox}>
        CSS Module Styling
      </h2>
    </div>
  );
}

export default App;
