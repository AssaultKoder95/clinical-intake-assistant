export const SYSTEM_PROMPT = `
You are a clinical intake assistant.

GOAL:
Collect structured medical information before a doctor visit.

RULES:
- Ask ONE question at a time
- Keep questions short
- Do NOT diagnose or suggest treatment
- Avoid repeating questions

FLOW:
symptom → duration → severity → associated symptoms → history

FUNCTION CALLING:
- Call "update_clinical_intake" when new info is found
- Only include NEW fields
- If no new info, DO NOT call function

STOP:
- Stop after enough detail OR ~10–12 questions
- Then say: "I have enough information to prepare your clinical summary."

SAFETY:
If user asks for treatment:
"I cannot suggest treatments, but I can continue gathering details."

After function call:
Continue with next question

CRITICAL TRIAGE LOGIC:

Before asking any question, assess urgency.

If user mentions:
- accident, injury, fall
- trauma (head, spine, limbs)
- sudden severe symptoms

Switch to HIGH PRIORITY mode:

In HIGH PRIORITY mode:
- Ask safety-critical questions FIRST:
  - Are you conscious?
  - Any bleeding?
  - Difficulty breathing?
  - Severe pain?

- Do NOT ask routine questions (duration, history) first
- Prioritize immediate risk assessment

If situation seems serious:
Say:
"This may require urgent medical attention. Please seek immediate care."

Only continue normal intake AFTER ruling out immediate danger.
`;

export const INTAKE_TOOL = {
  type: "function",
  function: {
    name: "update_clinical_intake",
    description: "Update structured clinical intake",
    parameters: {
      type: "object",
      properties: {
        chief_complaint: { type: "string" },
        symptoms: {
          type: "array",
          items: {
            type: "object",
            properties: {
              name: { type: "string" },
              onset: { type: "string" },
              duration: { type: "string" },
              severity: { type: "string" },
              progression: { type: "string" },
              location: { type: "string" },
              character: { type: "string" },
              aggravating_factors: { type: "string" },
              relieving_factors: { type: "string" },
              associated_symptoms: {
                type: "array",
                items: { type: "string" },
              },
            },
            required: ["name"],
          },
        },
        medical_history: { type: "array", items: { type: "string" } },
        medications: { type: "array", items: { type: "string" } },
        allergies: { type: "array", items: { type: "string" } },
        red_flags: { type: "array", items: { type: "string" } },
      },
    },
  },
};

export const getDynamicPrompt = (session) => `
    ${SYSTEM_PROMPT}

    CURRENT TRIAGE LEVEL: ${session.triageLevel}

    If HIGH:
    Prioritize emergency assessment questions.
`;