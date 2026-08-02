import { useState } from "react";
import { useUser } from "../context/UserContext";

function NamePopup() {
  const { userName, saveName } = useUser();
  const [input, setInput] = useState("");

  if (userName) return null;

  const handleSubmit = () => {
    if (input.trim() === "") return;
    saveName(input.trim());
  };

  return (
    <div className="name-popup-overlay">
      <div className="name-popup-card">
        <h2>👋 Welcome to StudyHub!</h2>
        <p>Aapka naam kya hai?</p>
        <input
          type="text"
          className="add-task-input"
          placeholder="Apna naam likhein"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          autoFocus
        />
        <button className="btn-primary" onClick={handleSubmit}>
          Continue
        </button>
      </div>
    </div>
  );
}

export default NamePopup;