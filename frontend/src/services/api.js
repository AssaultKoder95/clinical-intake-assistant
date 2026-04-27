const API_URL = "http://localhost:3000";

export const chatWithAssistant = async (sessionId, message) => {
  const res = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, message }),
  });
  if (!res.ok) throw new Error("Failed to send message");
  return res.json();
};

export const fetchSummary = async (sessionId) => {
  const res = await fetch(`${API_URL}/summary/${sessionId}`);
  if (!res.ok) throw new Error("Failed to fetch summary");
  return res.json();
};

export const fetchSoapNotes = async (sessionId) => {
  const res = await fetch(`${API_URL}/soap-note/${sessionId}`);
  if (!res.ok) throw new Error("Failed to fetch SOAP notes");
  return res.text();
};

export const fetchClinicalNotes = async (sessionId) => {
  const res = await fetch(`${API_URL}/clinical-note/${sessionId}`);
  if (!res.ok) throw new Error("Failed to fetch clinical notes");
  return res.json();
};
