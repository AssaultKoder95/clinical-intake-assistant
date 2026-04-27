import React from "react";

const ChatMessage = ({ msg }) => {
  const isUser = msg.role === "user";
  
  return (
    <div className={`message-container ${isUser ? "user" : "assistant"}`}>
      <div className="message-bubble">
        {msg.content}
      </div>
    </div>
  );
};

export default ChatMessage;
