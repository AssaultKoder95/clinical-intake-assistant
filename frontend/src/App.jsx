import React, { useEffect, useRef } from "react";
import "./App.css";
import { useClinicalIntake } from "./hooks/useClinicalIntake";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import StateSidebar from "./components/StateSidebar";

export default function App() {
  const {
    messages,
    liveState,
    soapNote,
    clinicalNote,
    isLoading,
    error,
    sendMessage,
    generateReport,
  } = useClinicalIntake();

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleAction = async (type) => {
    const result = await generateReport(type);
    if (type === "summary" && result) {
      alert(JSON.stringify(result, null, 2));
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Clinical Intake Assistant</h1>
        <div className="status-indicator">
          <span className={`dot ${isLoading ? "loading" : "online"}`}></span>
          {isLoading ? "Analyzing..." : "Ready"}
        </div>
      </header>

      <main className="main-chat-section">
        <div className="chat-window">
          {messages.map((msg, idx) => (
            <ChatMessage key={idx} msg={msg} />
          ))}
          {error && <div className="error-message">{error}</div>}
          <div ref={messagesEndRef} />
        </div>

        <ChatInput onSend={sendMessage} disabled={isLoading} />
      </main>

      <StateSidebar
        state={liveState}
        soapNote={soapNote}
        clinicalNote={clinicalNote}
        onAction={handleAction}
      />
    </div>
  );
}