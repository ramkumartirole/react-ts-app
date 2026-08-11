// App.tsx
import React from "react";
import AppButton from "./AppButton";

function App() {
  const handlePrimaryClick = () => {
    alert("Primary Button Clicked!");
  };

  const handleSecondaryClick = () => {
    console.log("Secondary Button Clicked!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Custom Button Example</h1>

      <AppButton
        label="Click Me (Alert)"
        onClick={handlePrimaryClick}
        color="primary"
      />

      <AppButton
        label="Log to Console"
        onClick={handleSecondaryClick}
        color="secondary"
      />
    </div>
  );
}

export default App;
