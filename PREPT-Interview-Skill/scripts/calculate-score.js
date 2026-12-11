#!/usr/bin/env node
// calculate-score.js
// Weighted interview score calculator for the PREPT AI Interview Skill.
// No network requests. Validates inputs and returns a structured JSON result.
//
// Usage:
//   node scripts/calculate-score.js 8 7 8 9 7
//   node scripts/calculate-score.js scores.json
//
// JSON file shape:
// {
//   "technicalAccuracy": 8,
//   "problemSolving": 7,
//   "communication": 8,
//   "relevance": 9,
//   "completeness": 7
// }
// (Also accepts technical, problemSolving, communication, relevance, completeness.)

const fs = require("fs");

const DIMS = [
  { key: "technicalAccuracy", alias: "technical", label: "Technical accuracy", multiplier: 3 },
  { key: "problemSolving", alias: "problemSolving", label: "Problem-solving", multiplier: 2.5 },
  { key: "communication", alias: "communication", label: "Communication", multiplier: 1.5 },
  { key: "relevance", alias: "relevance", label: "Relevance", multiplier: 1.5 },
  { key: "completeness", alias: "completeness", label: "Completeness", multiplier: 1.5 },
];

function isNum(v) {
  return typeof v === "number" && Number.isFinite(v);
}

function validateScore(name, v) {
  if (!isNum(v)) throw new Error(`${name} must be a number`);
  if (v < 0 || v > 10) throw new Error(`${name} must be between 0 and 10`);
}

function readInput() {
  const arg = process.argv[2];
  if (!arg) {
    throw new Error(
      "Usage: node calculate-score.js <a> <b> <c> <d> <e>  OR  node calculate-score.js scores.json"
    );
  }
  // JSON file path
  if (arg.toLowerCase().endsWith(".json")) {
    const raw = fs.readFileSync(arg, "utf8");
    const obj = JSON.parse(raw);
    return {
      technicalAccuracy: obj.technicalAccuracy ?? obj.technical,
      problemSolving: obj.problemSolving,
      communication: obj.communication,
      relevance: obj.relevance,
      completeness: obj.completeness,
    };
  }
  // Positional args
  if (process.argv.length < 7) {
    throw new Error("Expected 5 numeric scores (or a JSON file).");
  }
  return {
    technicalAccuracy: Number(process.argv[2]),
    problemSolving: Number(process.argv[3]),
    communication: Number(process.argv[4]),
    relevance: Number(process.argv[5]),
    completeness: Number(process.argv[6]),
  };
}

function round1(n) {
  return Math.round(n * 10) / 10;
}

function band(score) {
  if (score >= 85) return "Ready";
  if (score >= 70) return "Nearly Ready";
  if (score >= 50) return "Needs Improvement";
  return "Not Ready";
}

function main() {
  const input = readInput();

  for (const d of DIMS) {
    validateScore(d.label, input[d.key]);
  }

  const dimensionResults = DIMS.map((d) => ({
    dimension: d.label,
    score: input[d.key],
    multiplier: d.multiplier,
    contribution: round1(input[d.key] * d.multiplier),
  }));

  const total = dimensionResults.reduce((s, d) => s + d.contribution, 0);
  const finalScore = round1(total);

  const result = {
    dimensions: dimensionResults,
    finalScore,
    readinessBand: band(finalScore),
    formula:
      "(Technical accuracy x3) + (Problem-solving x2.5) + (Communication x1.5) + (Relevance x1.5) + (Completeness x1.5)",
  };

  console.log(JSON.stringify(result, null, 2));
}

try {
  main();
} catch (err) {
  console.error(JSON.stringify({ error: err.message }, null, 2));
  process.exit(1);
}