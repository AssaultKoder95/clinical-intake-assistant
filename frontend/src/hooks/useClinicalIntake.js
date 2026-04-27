import { useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import * as api from "../services/api";

export const useClinicalIntake = () => {
  const [sessionId] = useState(uuidv4());
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hi, what brings you in today?" },
  ]);
  const [liveState, setLiveState] = useState({});
  const [soapNote, setSoapNote] = useState("");
  const [clinicalNote, setClinicalNote] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendMessage = useCallback(async (text) => {
    if (!text.trim()) return;

    const userMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const data = await api.chatWithAssistant(sessionId, text);
      const botMessage = {
        role: "assistant",
        content: data.reply || "(no response)",
      };
      setMessages((prev) => [...prev, botMessage]);
      setLiveState(data.state || {});
    } catch (err) {
      setError("Failed to connect to the assistant. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  const generateReport = useCallback(async (type) => {
    setIsLoading(true);
    setError(null);
    try {
      if (type === "soap") {
        const data = await api.fetchSoapNotes(sessionId);
        setSoapNote(data);
      } else if (type === "clinical") {
        const data = await api.fetchClinicalNotes(sessionId);
        setClinicalNote(data);
      } else if (type === "summary") {
        const data = await api.fetchSummary(sessionId);
        // Special handling for alert summary if desired, or just set to state
        return data; 
      }
    } catch (err) {
      setError(`Failed to fetch ${type} report.`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [sessionId]);

  return {
    messages,
    liveState,
    soapNote,
    clinicalNote,
    isLoading,
    error,
    sendMessage,
    generateReport,
  };
};
