import React from "react";

function Display({ message }) {
  return (
    <div style={{ marginTop: "20px", padding: "10px", border: "1px dashed #666" }}>
      <h3>Display Component</h3>
      <p>Shared State: {message}</p>
    </div>
  );
}

export default Display;
