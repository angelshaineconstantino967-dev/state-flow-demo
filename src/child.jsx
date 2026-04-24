import React from "react";

function Child({ message, onUpdate }) {
  return (
    <div style={{ margin: "10px", padding: "10px", border: "1px solid #ccc" }}>
      <h3>Child Component</h3>
      <p>Received from Parent: {message}</p>
      {/* Step 3.2: Event handling */}
      <button onClick={() => onUpdate("Updated by Child")}>
        Update Parent State
      </button>
    </div>
  );
}

export default Child;

