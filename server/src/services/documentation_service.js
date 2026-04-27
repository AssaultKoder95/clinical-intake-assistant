export function generateClinicalNote(state) {
  const symptom = state.symptoms?.[0] || {};
  const cc = state.chief_complaint || "Not specified";

  const hpiParts = [];
  if (symptom.name) hpiParts.push(`Patient reports ${symptom.name}`);
  if (symptom.duration) hpiParts.push(`for ${symptom.duration}`);
  if (symptom.onset) hpiParts.push(`(onset: ${symptom.onset})`);
  if (symptom.severity) hpiParts.push(`Severity: ${symptom.severity}`);
  if (symptom.progression) hpiParts.push(`Progression: ${symptom.progression}`);
  if (symptom.location) hpiParts.push(`Location: ${symptom.location}`);
  if (symptom.character) hpiParts.push(`Character: ${symptom.character}`);

  const hpi = hpiParts.length > 0 ? hpiParts.join(", ") + "." : "Details not fully captured.";
  const ros = symptom.associated_symptoms?.length > 0
    ? `Positive: ${symptom.associated_symptoms.join(", ")}`
    : "No associated symptoms reported.";

  return { cc, hpi, ros };
}

export function generateSOAPNote(state) {
  const symptom = state.symptoms?.[0] || {};
  const cc = state.chief_complaint || "Not specified";

  let hpi = "";
  if (symptom.name) hpi += `Patient presents with ${symptom.name}`;
  if (symptom.duration) hpi += ` for ${symptom.duration}`;
  if (symptom.onset) hpi += `, with onset ${symptom.onset}`;
  if (symptom.progression) hpi += `, described as ${symptom.progression}`;
  if (symptom.location) hpi += `, located in the ${symptom.location}`;
  if (symptom.character) hpi += `, characterized as ${symptom.character}`;
  if (symptom.severity) hpi += `. Severity reported as ${symptom.severity}`;
  if (symptom.aggravating_factors) hpi += `. Worsened by ${symptom.aggravating_factors}`;
  if (symptom.relieving_factors) hpi += `. Relieved by ${symptom.relieving_factors}`;
  if (symptom.associated_symptoms?.length) hpi += `. Associated symptoms include ${symptom.associated_symptoms.join(", ")}`;
  else hpi += `. No associated symptoms reported`;
  hpi += ".";

  const ROS_MAP = {
    constitutional: ["fever", "fatigue", "weight loss", "chills"],
    respiratory: ["cough", "shortness of breath", "wheezing"],
    gastrointestinal: ["nausea", "vomiting", "diarrhea", "abdominal pain"],
    neurological: ["headache", "dizziness", "weakness", "blurred vision"],
    musculoskeletal: ["joint pain", "back pain", "stiffness"],
  };

  const rosBuckets = { constitutional: [], respiratory: [], gastrointestinal: [], neurological: [], musculoskeletal: [], other: [] };
  const assoc = symptom.associated_symptoms || [];

  assoc.forEach((sym) => {
    let found = false;
    for (const system in ROS_MAP) {
      if (ROS_MAP[system].includes(sym.toLowerCase())) {
        rosBuckets[system].push(sym);
        found = true;
        break;
      }
    }
    if (!found) rosBuckets.other.push(sym);
  });

  let ros = "";
  for (const [system, values] of Object.entries(rosBuckets)) {
    ros += values.length > 0 ? `${system.toUpperCase()}: Positive for ${values.join(", ")}\n` : `${system.toUpperCase()}: Negative\n`;
  }

  const objective = "No vitals or physical exam data available.";
  const assessment = "Symptoms require clinical evaluation. No diagnosis provided.";
  let plan = state.red_flags?.length > 0 ? "Urgent medical evaluation recommended due to red flag symptoms." : "Routine clinical consultation recommended.";

  return `
------------------------------
SOAP NOTE
------------------------------
S: SUBJECTIVE
CC: ${cc}
HPI: ${hpi}
ROS: ${ros}
O: OBJECTIVE
${objective}
A: ASSESSMENT
${assessment}
P: PLAN
${plan}
------------------------------
`;
}

export function generatePrettyNote(state) {
  const { cc, hpi, ros } = generateClinicalNote(state);
  return `
CC:
${cc}

HPI:
${hpi}

ROS:
${ros}
  `;
}
