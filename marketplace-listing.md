# Agensi Marketplace Listing — PREPT – AI Interview Coach

## Product title
PREPT – AI Interview Coach

## Tagline
Practice realistic interviews and get structured, honest feedback powered by your AI agent.

## Short description
An AI-powered interview preparation and evaluation skill that helps candidates practice realistic job interviews, improve their answers, and receive structured performance feedback.

## Full description
PREPT – AI Interview Coach is a self-contained AI Agent Skill extracted from the PREPT AI Interview Marketplace. It helps candidates prepare for target roles by analyzing a job description, generating tailored technical, behavioral, scenario, and problem-solving questions, running an interactive one-question-at-a-time mock interview, evaluating each answer with a transparent weighted rubric, and producing a scored feedback report.

It runs entirely inside the buyer's AI agent using the agent's own reasoning. No external APIs, databases, authentication services, video services, or payment services are required.

## Main features
- Job description analysis and competency extraction.
- Personalized interview question generation (6 by default, 3–12 configurable).
- One-question-at-a-time interactive interview flow.
- Commands: start, continue, skip, pause, end, generate report.
- Five-dimension evaluation with verdicts (STRONG/GOOD/FAIR/WEAK).
- Weighted overall score out of 100 with readiness bands.
- Insufficient-evidence handling (no unsupported scores).
- Final feedback report with strengths, weaknesses, improved answers, learning topics, and a 2-week improvement plan.
- Optional weighted score calculator script.

## Supported interview categories
- FRONTEND
- BACKEND
- FULLSTACK
- DSA
- SYSTEM_DESIGN
- BEHAVIORAL
- DEVOPS
- MOBILE

## Intended audience
- Job seekers and students preparing for interviews.
- Career switchers entering tech roles.
- Professionals targeting senior or leadership roles.
- Candidates wanting structured, honest practice feedback.

## Usage instructions
1. Download and extract the package.
2. Load `SKILL.md` into a compatible AI agent.
3. Start with `start interview`.
4. Provide target job title, seniority, and job description.
5. Answer questions one at a time.
6. Use `skip`, `pause`, `end interview`, or `generate report` as needed.
7. Review the final feedback report.

## Keywords
interview, mock interview, interview coach, job preparation, career, technical interview, behavioral interview, feedback, scoring, resume preparation

## Price recommendation
- Introductory price: $9.99
- Developer share (70%): $6.99 per sale
- Agensi share (30%): $3.00 per sale
- Listing is free.

## Limitations
- Practice assessment only; not a real hiring decision.
- No real human interviews or video calls.
- No persistent storage across sessions.
- Scoring depends on the host AI agent's reasoning.
- No resume or PDF parsing is included.
- No external API or service is required for the core workflow.

## Frequently asked questions
**Q: Does this require an API key?**  
A: No. The skill uses the host AI agent's reasoning.

**Q: Can it run offline?**  
A: Yes, once the package is loaded into the agent; no network calls are made by the skill.

**Q: How many questions are generated?**  
A: Six by default; configurable from 3 to 12.

**Q: Is this a real interview?**  
A: No. It is a practice assessment and not a hiring decision.

**Q: Does it store my answers?**  
A: No. The skill itself does not persist data.

## Package contents
- `SKILL.md`
- `references/` (4 files)
- `templates/` (2 files)
- `examples/` (2 files)
- `scripts/calculate-score.js`
- `README.md`