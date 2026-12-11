# AI Feedback Report

**Candidate:** Alex
**Target role:** Frontend Engineer
**Experience level:** Mid (3–5 yrs)
**Date:** 2026-12-11
**Questions answered:** 6 of 6

---

## Overall score: 78/100 — Nearly Ready

## Dimension averages (0–10)

| Dimension | Average |
|---|---|
| Technical accuracy | 7.5 |
| Problem-solving | 7.7 |
| Relevance | 8.5 |
| Communication | 8.2 |
| Practical understanding | 7.3 |

## Per-question results

| # | Category | Score (0–100) | Verdict |
|---|---|---|---|
| 1 | Technical | 79 | GOOD |
| 2 | Technical | 71 | GOOD |
| 3 | Problem-solving | 86 | STRONG |
| 4 | Behavioral | 72 | GOOD |
| 5 | Scenario | 77 | GOOD |
| 6 | Communication | 85 | STRONG |

### Question details

#### Q1 — Technical — 79/100 — GOOD
- **Question:** Explain how React's reconciliation works and when you would use `useMemo` vs `useCallback`.
- **Candidate answer (summary):** Described virtual DOM diffing; useMemo for expensive computations, useCallback for stable function refs.
- **Scores:** Technical 8, Problem-solving 7, Relevance 9, Communication 8, Practical 7
- **Strengths:**
  - Accurate reconciliation mental model
  - Correctly tied useCallback to React.memo
- **Improvements:**
  - Mention dependency array pitfalls and when not to memoize
- **Notes:** Strong fundamentals; small depth gap on memoization cost.

#### Q2 — Technical — 71/100 — GOOD
- **Question:** How would you optimize a slow-rendering list of 10,000 items in React?
- **Candidate answer (summary):** Virtualization (react-window), memoized rows, avoid inline props, pagination fallback.
- **Scores:** Technical 7, Problem-solving 7, Relevance 8, Communication 7, Practical 6
- **Strengths:**
  - Practical solution; avoids premature optimization
- **Improvements:**
  - Discuss windowing trade-offs and accessibility of virtualized lists
- **Notes:** Good; lacks depth on edge cases.

#### Q3 — Problem-solving — 86/100 — STRONG
- **Question:** A page's LCP is 4.5s. Walk me through diagnosis and fix.
- **Candidate answer (summary):** Lighthouse + waterfall; images/scripts; compress, preload LCP, code-split, defer; re-measure.
- **Scores:** Technical 9, Problem-solving 9, Relevance 9, Communication 8, Practical 7
- **Strengths:**
  - Data-driven; covers images, scripts, code split
- **Improvements:**
  - Mention field data (CrUX) and font loading
- **Notes:** Excellent.

#### Q4 — Behavioral — 72/100 — GOOD
- **Question:** Tell me about a time you disagreed with a design/product decision.
- **Candidate answer (summary):** Proposed simpler animation after showing perf impact; 30% load improvement.
- **Scores:** Technical 6, Problem-solving 7, Relevance 8, Communication 8, Practical 8
- **Strengths:**
  - STAR structure; quantified result
- **Improvements:**
  - Clarify own action vs team; more reflection
- **Notes:** Good story; slightly team-heavy "we".

#### Q5 — Scenario — 77/100 — GOOD
- **Question:** Friday 4pm critical checkout bug in production.
- **Candidate answer (summary):** Assess impact, rollback/hotfix, review, deploy, monitor, communicate, post-mortem.
- **Scores:** Technical 7, Problem-solving 8, Relevance 8, Communication 8, Practical 8
- **Strengths:**
  - Calm, structured, stakeholder comms
- **Improvements:**
  - Mention feature flags, on-call rotation, blameless culture
- **Notes:** Solid incident response.

#### Q6 — Communication — 85/100 — STRONG
- **Question:** Explain code splitting to a non-technical PM.
- **Candidate answer (summary):** Book-pages analogy; faster open; rest loaded on demand.
- **Scores:** Technical 8, Problem-solving 8, Relevance 9, Communication 10, Practical 8
- **Strengths:**
  - Simple analogy; no jargon
- **Improvements:**
  - Add one concrete example
- **Notes:** Excellent communication.

---

## Strengths (top 3–5)

- Strong frontend fundamentals and React mental model
- Data-driven problem solving (LCP diagnosis)
- Excellent stakeholder communication
- Calm, structured incident response
- Quantified behavioral example

## Weaknesses / gaps (top 3–5)

- Memoization depth (dependency arrays, cost)
- Virtualization edge cases and accessibility
- Field performance data (CrUX, fonts)
- Ownership clarity in behavioral stories
- Incident tooling (feature flags, on-call)

## Areas for improvement (prioritized)

1. Deepen React performance knowledge (profiler, memoization rules, virtualization a11y)
2. Practice behavioral stories with clearer personal ownership and reflection
3. Study real-world performance monitoring (Core Web Vitals field data)
4. Add incident-response depth (feature flags, rollback strategies)

## Recommended learning resources

- React docs: "Preserving and Resetting State", "useMemo/useCallback"
- web.dev: "Optimize Largest Contentful Paint", "Virtualize long lists"
- "Staff Engineer" / incident management primers for on-call practice
- STAR method practice with quantified outcomes

## Suggested practice questions

1. When would you NOT use useMemo, and why can over-memoization hurt?
2. How do you make a virtualized list accessible to screen readers?
3. Describe a time you took ownership of a failing project and turned it around.

## Final readiness assessment

Alex demonstrates solid mid-level frontend fundamentals and strong communication, with standout problem-solving on performance. The main gaps are depth in React performance tooling and ownership clarity in behavioral stories. With 1–2 more practice sessions focused on those areas, Alex should reach Interview Ready.

## Disclaimer

Scores are an AI estimate for practice purposes and are not a guarantee of real interview outcomes. Practice, not prediction.
---
