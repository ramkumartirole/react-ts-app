// AppButton.tsx
import React from "react";

// Button के Props का Type डिफाइन करें
interface AppButtonProps {
  label: string; // बटन के ऊपर दिखने वाला टेक्स्ट
  onClick: () => void; // क्लिक करने पर चलने वाला फंक्शन
  color?: "primary" | "secondary"; // Optional प्रोप: बटन का स्टाइल चेंज करने के लिए
}

// Component को Define करें
const AppButton: React.FC<AppButtonProps> = ({ label, onClick, color = "primary" }) => {
  // सिंपल इनलाइन स्टाइल्स (सिर्फ समझने के लिए)
  const buttonStyle = {
    backgroundColor: color === "primary" ? "#007bff" : "#6c757d",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
    margin: "5px",
  };

  return (
    <button style={buttonStyle} onClick={onClick}>
      {label}
    </button>
  );
};

export default AppButton;
