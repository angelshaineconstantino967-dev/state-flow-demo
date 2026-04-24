import React, { useState } from "react";
import Child from "./Child";
import Display from "./Display";

function Parent() {
  // Step 2.1: Create Parent State
  const [message, setMessage] = useState("Initial State");

  // Step 3.1: Callback function to update state
  const updateMessage = (newMessage) => {
    console.log("Updating state to:", newMessage);
    setMessage(newMessage);
  };

  return (
    <div>
      <h2>Parent Component</h2>
      <p>Current State: {message}</p>

      {/* Step 2.2: Pass state as props */}
      <Child message={message} onUpdate={updateMessage} />

      {/* Step 4.1: Multiple children sharing state */}
      <Child message={message} onUpdate={updateMessage} />

      {/* Step 4.2: Display component */}
      <Display message={message} />
    </div>
  );
}

export default Parent;
