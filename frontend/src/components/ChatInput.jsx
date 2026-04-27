import React, { useState } from "react";

const ChatInput = ({ onSend, disabled }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSend(input);
      setInput("");
    }
  };

  return (
    <form className="chat-input-container" onSubmit={handleSubmit}>
      <input
        className="chat-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe your symptoms..."
        disabled={disabled}
      />
      <button className="send-button" type="submit" disabled={!input.trim() || disabled}>
        {disabled ? "..." : "Send"}
      </button>
    </form>
  );
};

export default ChatInput;
