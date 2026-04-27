import OpenAI from "openai";
import { config } from "../config/index.js";
import { mergeState, getSafeMessages, hasEnoughData, detectHighRisk } from "../utils/clinical_helpers.js";
import { INTAKE_TOOL, getDynamicPrompt, SYSTEM_PROMPT } from "../prompts/clinical.js";
import * as sessionModel from "../models/session_model.js";

const client = new OpenAI(config.openai);

export async function processChat(sessionId, message) {
  if (!(await sessionModel.hasSession(sessionId))) {
    await sessionModel.createSession(sessionId);
  }

  const session = await sessionModel.getSession(sessionId);

  console.log(`\nSession: ${sessionId}`);
  console.log(`User: ${message}`);

  if (detectHighRisk(message)) {
    session.triageLevel = "high";
  } else {
    session.triageLevel = "normal";
  }

  // Red flag check
  const lower = message.toLowerCase();
  if (config.redFlags.some((f) => lower.includes(f))) {
    return {
      reply: "This may be a medical emergency. Please seek immediate care.",
      state: session.state,
    };
  }

  // Stop conditions
  if (session.questionCount >= config.maxQuestions || hasEnoughData(session.state)) {
    return {
      reply: "I have enough information to prepare your clinical summary.",
      state: session.state,
    };
  }

  session.messages.push({ role: "user", content: message });

  // First LLM Call
  const completion = await client.chat.completions.create({
    model: config.openai.model,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      ...getSafeMessages(session.messages),
    ],
    tools: [INTAKE_TOOL],
    tool_choice: "auto",
  });

  const response = completion.choices[0].message;
  let replyText = response.content || "";

  // Handle Tool Calls
  if (response.tool_calls?.length > 0) {
    session.messages.push(response);

    for (const toolCall of response.tool_calls) {
      const args = JSON.parse(toolCall.function.arguments);
      session.state = mergeState(session.state, args);

      session.messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify({ status: "ok", state: session.state }),
      });
    }

    const second = await client.chat.completions.create({
      model: config.openai.model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...getSafeMessages(session.messages),
      ],
    });

    const finalMsg = second.choices[0].message;
    replyText = finalMsg.content || "";
    session.messages.push(finalMsg);
  } else {
    session.messages.push(response);
  }

  if (replyText.includes("?")) {
    session.questionCount++;
  }

  console.log(`Assistant: ${replyText}`);
  console.log(`Questions asked: ${session.questionCount}`);

  // Save session state to Redis
  await sessionModel.saveSession(sessionId, session);

  return {
    reply: replyText,
    state: session.state,
  };
}

export async function getSession(sessionId) {
  return await sessionModel.getSession(sessionId);
}
