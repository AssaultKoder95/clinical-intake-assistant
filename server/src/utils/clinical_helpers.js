export function mergeSymptoms(existing = [], updates = []) {
  const map = new Map();
  existing.forEach((s) => map.set(s.name, { ...s }));

  updates.forEach((u) => {
    if (!map.has(u.name)) {
      map.set(u.name, u);
    } else {
      const prev = map.get(u.name);
      map.set(u.name, { ...prev, ...u });
    }
  });

  return Array.from(map.values());
}

export function mergeState(existing, update) {
  return {
    ...existing,
    ...update,
    symptoms: mergeSymptoms(existing.symptoms, update.symptoms),
  };
}

export function hasEnoughData(state) {
  const s = state.symptoms?.[0];
  return (
    state.chief_complaint &&
    s?.duration &&
    s?.severity &&
    s?.associated_symptoms
  );
}

export function getSafeMessages(messages, max = 12) {
  if (messages.length <= max) return messages;
  let slice = messages.slice(-max);
  if (slice[0]?.role === "tool") {
    slice = messages.slice(-(max + 1));
  }
  return slice;
}

export function detectHighRisk(message) {
  const highRiskKeywords = [
    "accident",
    "injury",
    "fall",
    "hit my head",
    "fracture",
  ];

  return highRiskKeywords.some(k =>
    message.toLowerCase().includes(k)
  );
}