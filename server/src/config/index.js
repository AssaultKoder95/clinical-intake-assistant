import dotenv from "dotenv";
import { Redis } from '@upstash/redis'
dotenv.config();

export const redis = Redis.fromEnv();

export const config = {
  port: process.env.PORT || 3000,
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://openrouter.ai/api/v1",
    model: "gpt-4o-mini",
  },
  redFlags: [
    "chest pain",
    "difficulty breathing",
    "shortness of breath",
    "unconscious",
    "seizure",
    "heavy bleeding",
    "stroke",
    "accident",
    "car accident",
    "road accident",
    "injury",
    "head injury",
    "fall",
  ],
  maxQuestions: 12,
};
