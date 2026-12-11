# Example Interview — Frontend Engineer (Mid-level)

This is a worked example showing the full workflow and scoring. It is the "tested example interview" referenced in the deliverables.

## Session header

- **Candidate alias:** Alex
- **Target job title:** Frontend Engineer
- **Experience level:** Mid (3–5 yrs)
- **Target company:** (not specified)
- **Interview type focus:** Mixed
- **Number of questions:** 6
- **Date:** 2026-12-11

## Job analysis (summary)

- **Key technical skills:** React, TypeScript, state management, performance, accessibility, testing
- **Key soft skills:** communication, collaboration, ownership
- **Core responsibilities:** build and maintain web UI, collaborate with designers/backend, ensure quality
- **Interview difficulty:** Mid
- **Question mix:** 2 technical, 1 problem-solving, 1 behavioral, 1 scenario, 1 communication

## Questions and answers

### Q1 — Technical

**Question:** Explain how React's reconciliation works and when you would use `useMemo` vs `useCallback`.

**Candidate answer:** React compares the new virtual DOM to the old one and updates only changed nodes. I use `useMemo` to cache expensive computations and `useCallback` to keep function references stable so child components don't re-render unnecessarily.

**Follow-up:** "Can you give an example where `useCallback` actually prevents a re-render?"

**Candidate answer:** If a child is wrapped in `React.memo` and receives a callback prop, `useCallback` keeps the reference stable so the memoized child skips re-rendering.

### Q2 — Technical

**Question:** How would you optimize a slow-rendering list of 10,000 items in React?

**Candidate answer:** I'd use virtualization with react-window or react-virtual, and memoize row components. Also avoid inline objects in props. Maybe add pagination if virtualization isn't enough.

### Q3 — Problem-solving

**Question:** A page's Largest Contentful Paint is 4.5s. Walk me through how you'd diagnose and fix it.

**Candidate answer:** I'd run Lighthouse and check the network waterfall. Likely a large image or render-blocking script. I'd compress images, use modern formats, preload the LCP image, code-split, and defer non-critical JS. Then re-measure.

### Q4 — Behavioral

**Question:** Tell me about a time you disagreed with a design or product decision. How did you handle it?

**Candidate answer:** In my last project, product wanted a complex animation that hurt performance. I gathered data showing the perf impact, proposed a simpler alternative, and we agreed on a compromise that kept the feel but improved load time by 30%.

### Q5 — Scenario

**Question:** It's Friday 4pm. A critical bug is reported in production affecting checkout. Walk me through your next 60 minutes.

**Candidate answer:** First assess impact and severity. Roll back if possible. If not, hotfix with a minimal change, get a quick review, deploy, monitor. Communicate status to stakeholders. Write a post-mortem Monday.

### Q6 — Communication

**Question:** Explain the concept of "code splitting" to a non-technical product manager.

**Candidate answer:** It's like loading only the pages of a book you're currently reading instead of the whole book at once, so the app opens faster. Users download the rest only when needed.

## Evaluation

### Q1 — Technical — 79/100 — GOOD
- Technical: 8 — Correct reconciliation summary; useMemo/useCallback distinction correct.
- Problem-solving: 7 — Explains mechanism; minor gap on dependency arrays.
- Relevance: 9 — Directly answers.
- Communication: 8 — Clear.
- Practical: 7 — Mentions React.memo interaction.
- Strengths: Accurate mental model; good example with memo.
- Improvements: Mention dependency array pitfalls and when NOT to memoize.
- Notes: Strong fundamentals; small depth gap on memoization cost.

### Q2 — Technical — 71/100 — GOOD
- Technical: 7 — Names virtualization; correct tools.
- Problem-solving: 7 — Considers pagination fallback.
- Relevance: 8 — Addresses the 10k case.
- Communication: 7 — Clear.
- Practical: 6 — Could mention overscan, dynamic heights.
- Strengths: Practical solution; avoids premature optimization.
- Improvements: Discuss windowing trade-offs and accessibility of virtualized lists.
- Notes: Good; lacks depth on edge cases.

### Q3 — Problem-solving — 86/100 — STRONG
- Technical: 9 — Correct LCP causes and fixes.
- Problem-solving: 9 — Structured diagnose-then-fix loop.
- Relevance: 9 — Direct.
- Communication: 8 — Clear.
- Practical: 7 — Mentions re-measurement.
- Strengths: Data-driven; covers images, scripts, code split.
- Improvements: Mention field data (CrUX) and font loading.
- Notes: Excellent.

### Q4 — Behavioral — 72/100 — GOOD
- Technical: 6 — N/A-ish; some perf data.
- Problem-solving: 7 — Compromise approach.
- Relevance: 8 — Answers the prompt.
- Communication: 8 — Clear narrative.
- Practical: 8 — Real outcome (30%).
- Strengths: STAR structure; quantified result.
- Improvements: Clarify own action vs team; more reflection.
- Notes: Good story; slightly team-heavy "we".

### Q5 — Scenario — 77/100 — GOOD
- Technical: 7 — Rollback/hotfix awareness.
- Problem-solving: 8 — Prioritization correct.
- Relevance: 8 — Addresses incident.
- Communication: 8 — Clear steps.
- Practical: 8 — Monitoring + post-mortem.
- Strengths: Calm, structured, stakeholder comms.
- Improvements: Mention feature flags, on-call rotation, blameless culture.
- Notes: Solid incident response.

### Q6 — Communication — 85/100 — STRONG
- Technical: 8 — Accurate analogy.
- Problem-solving: 8 — N/A-ish.
- Relevance: 9 — Direct.
- Communication: 10 — Excellent audience adaptation.
- Practical: 8 — Real benefit stated.
- Strengths: Simple analogy; no jargon.
- Improvements: Add one concrete example.
- Notes: Excellent communication.

## Overall

Per-question scores: 79, 71, 86, 72, 77, 85 → mean = 78.3 → **78/100 — Nearly Ready**.

Dimension averages (0–10):
- Technical: 7.5
- Problem-solving: 7.7
- Relevance: 8.5
- Communication: 8.2
- Practical: 7.3

See `examples/sample-feedback-report.md` for the rendered report.
---
