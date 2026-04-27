import { redis } from "../config/index.js";

const SESSION_PREFIX = "session:";
const TTL = 3600; // 1 hour in seconds

export const getSession = async (sessionId) => {
  return await redis.get(`${SESSION_PREFIX}${sessionId}`);
};

export const saveSession = async (sessionId, sessionData) => {
  await redis.set(`${SESSION_PREFIX}${sessionId}`, sessionData, { ex: TTL });
};

export const createSession = async (sessionId) => {
  const session = {
    messages: [],
    state: { symptoms: [] },
    questionCount: 0,
  };
  await saveSession(sessionId, session);
  return session;
};

export const hasSession = async (sessionId) => {
  const exists = await redis.exists(`${SESSION_PREFIX}${sessionId}`);
  return exists === 1;
};
