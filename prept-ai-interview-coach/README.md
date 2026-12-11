# PREPT AI Interview Coach

An independent AI agent skill for Agensi.io. It coaches a candidate through a complete mock job interview and produces a scored feedback report, using only the AI agent's native capabilities — no API keys, databases, or external services required.

## Contents

```
prept-ai-interview-coach/
├── SKILL.md
├── README.md
├── references/
│   ├── interview-methodology.md
│   ├── evaluation-rubric.md
│   └── scoring-guide.md
├── templates/
│   ├── interview-template.md
│   └── feedback-report.md
├── scripts/
│   └── calculate-score.js
└── examples/
    ├── example-interview.md
    └── sample-feedback-report.md
```

## Installation (Agensi)

1. Zip the `prept-ai-interview-coach/` folder (SKILL.md must be at the root of the ZIP).
2. Upload the ZIP on the Agensi submit form.
3. (Optional) Review the suggested Agensi tools; this skill needs none to function.

## Usage

Ask your agent to use the skill, e.g.:

> "Use the PREPT AI Interview Coach skill to run a mock frontend engineer interview for me."

The coach will collect your target role, experience level, and job description, then run the interview one question at a time and deliver a scored report.

## Scoring

See `references/scoring-guide.md`. Overall score is a weighted mean of per-question scores (0–100), using:

- Technical accuracy 30%
- Problem-solving 25%
- Relevance 20%
- Communication 15%
- Practical understanding 10%

## Optional script

```
node scripts/calculate-score.js input.json
```

## License

Personal use through Agensi. Do not redistribute.
---
