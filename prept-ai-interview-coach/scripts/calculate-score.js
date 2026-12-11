#!/usr/bin/env node
// Optional helper: compute weighted interview scores from a JSON file.
// Usage: node scripts/calculate-score.js input.json
// Input JSON shape:
// {
//   "questions": [
//     { "technical": 8, "problemSolving": 7, "relevance": 9, "communication": 7, "practical": 6 }
//   ]
// }
// Prints per-question and overall scores.

const fs = require("fs");

const W = {
  technical: 0.30,
  problemSolving: 0.25,
  relevance: 0.20,
  communication: 0.15,
  practical: 0.10,
};

function round(n) {
  return Math.round(n);
}

function main() {
  const file = process.argv[2];
  if (!file) {
    console.error("Usage: node calculate-score.js <input.json>");
    process.exit(1);
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    console.error("Failed to read/parse JSON:", e.message);
    process.exit(1);
  }
  const qs = Array.isArray(data.questions) ? data.questions : [];
  if (qs.length === 0) {
    console.log(JSON.stringify({ overall: 0, questions: [] }, null, 2));
    return;
  }
  const perQ = qs.map((q, i) => {
    const dims = {
      technical: Number(q.technical) || 0,
      problemSolving: Number(q.problemSolving) || 0,
      relevance: Number(q.relevance) || 0,
      communication: Number(q.communication) || 0,
      practical: Number(q.practical) || 0,
    };
    const raw =
      W.technical * dims.technical +
      W.problemSolving * dims.problemSolving +
      W.relevance * dims.relevance +
      W.communication * dims.communication +
      W.practical * dims.practical;
    return { index: i + 1, ...dims, weighted: Number(raw.toFixed(2)), score100: round(raw * 10) };
  });
  const overall = round(perQ.reduce((a, q) => a + q.score100, 0) / perQ.length);
  const band =
    overall >= 85 ? "Interview Ready" :
    overall >= 70 ? "Nearly Ready" :
    overall >= 50 ? "Needs Practice" : "Not Yet Ready";
  const dims = ["technical", "problemSolving", "relevance", "communication", "practical"];
  const averages = {};
  for (const d of dims) {
    averages[d] = Number((perQ.reduce((a, q) => a + q[d], 0) / perQ.length).toFixed(1));
  }
  console.log(JSON.stringify({ overall, band, averages, questions: perQ }, null, 2));
}

main();