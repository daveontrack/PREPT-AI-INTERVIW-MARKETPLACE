# PREPT – AI Interview Coach

An AI-powered interview preparation and evaluation skill that helps candidates practice realistic job interviews, improve their answers, and receive structured performance feedback.

## Product overview
PREPT – AI Interview Coach is a self-contained AI Agent Skill. It runs entirely inside a compatible AI agent using the agent's own reasoning. No external APIs, databases, authentication services, video services, or payment services are required.

It was extracted from the PREPT AI Interview Marketplace methodology and adapted into a portable skill.

## Installation
1. Download `PREPT-Interview-Skill.zip`.
2. Extract the archive.
3. Load `SKILL.md` into a compatible AI agent.
4. Start a session with `start interview`.

## Supported AI agents
- Claude Code
- Codex CLI
- Cursor
- Gemini CLI
- OpenClaw

## Example commands
- `start interview`
- `continue`
- `skip`
- `pause`
- `end interview`
- `generate report`

## Interview workflow
1. Collect candidate information (job title, seniority, job description).
2. Analyze the job description.
3. Generate personalized questions (6 by default).
4. Conduct a one-question-at-a-time interview.
5. Evaluate each answer on five dimensions.
6. Calculate the weighted overall score.
7. Generate a final feedback report.

## Scoring methodology
Dimensions (0–10 each):
- Technical accuracy — 30%
- Problem-solving — 25%
- Communication — 15%
- Relevance — 15%
- Completeness — 15%

Formula:
```
Final score = (Technical × 3) + (Problem-solving × 2.5) + (Communication × 1.5) + (Relevance × 1.5) + (Completeness × 1.5)
```

Verdicts: STRONG (8–10), GOOD (6–7), FAIR (4–5), WEAK (0–3).

Readiness bands: Ready (85–100), Nearly Ready (70–84), Needs Improvement (50–69), Not Ready (0–49).

Optional score calculator:
```
node scripts/calculate-score.js 8 7 8 8 7
```

## Privacy and security
- No API keys are requested or stored.
- No external services are contacted for the core workflow.
- No candidate data is persisted by the skill itself.
- No secrets are included in the package.

## Supported interview categories
- FRONTEND
- BACKEND
- FULLSTACK
- DSA
- SYSTEM_DESIGN
- BEHAVIORAL
- DEVOPS
- MOBILE

## Known limitations
- Practice assessment only; not a real hiring decision.
- Scoring depends on the host agent's reasoning; the calculator only computes the weighted total.
- No persistent storage across sessions.
- No real human interviews or video calls.
- No resume/PDF parsing is included.