import * as chatService from "../services/chat_service.js";
import * as docService from "../services/documentation_service.js";

export const chat = async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    if (!sessionId || !message) {
      return res.status(400).json({ error: "sessionId and message are required" });
    }
    const result = await chatService.processChat(sessionId, message);
    res.json(result);
  } catch (error) {
    console.error("Chat Controller Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getSummary = async (req, res) => {
  const session = await chatService.getSession(req.params.sessionId);
  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }
  res.json(session.state);
};

export const getClinicalNote = async (req, res) => {
  const session = await chatService.getSession(req.params.sessionId);
  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }
  const note = docService.generatePrettyNote(session.state);
  res.json(note);
};

export const getSOAPNote = async (req, res) => {
  const session = await chatService.getSession(req.params.sessionId);
  if (!session) {
    return res.status(404).json({ error: "Session not found" });
  }
  const note = docService.generateSOAPNote(session.state);
  res.send(note);
};
