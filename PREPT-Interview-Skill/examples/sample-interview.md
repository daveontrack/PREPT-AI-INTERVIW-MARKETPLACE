# Sample Interview — Mid-Level Frontend Engineer

## Candidate profile
- Name: Alex
- Target job title: Frontend Engineer
- Seniority: Mid
- Interview category: FRONTEND
- Target company: (not specified)
- Focus areas: React, performance, accessibility

## Job description summary
- Role summary: Build and maintain React-based web applications with a focus on performance and accessibility.
- Required technical skills: React, JavaScript/TypeScript, CSS, browser APIs, performance optimization, accessibility.
- Required soft skills: communication, collaboration, problem-solving.
- Key responsibilities: feature development, code reviews, performance tuning, accessibility audits.
- Difficulty level: Mid
- Question mix: 2 technical, 1 problem-solving, 1 scenario, 2 behavioral.

## Questions and answers

### Question 1 (Technical — easy)
**Question:** Explain the difference between `useMemo` and `useCallback` in React, and give a case where each is appropriate.
**Answer:** "`useMemo` memoizes a computed value, while `useCallback` memoizes a function. I use `useMemo` for expensive calculations and `useCallback` when passing callbacks to child components to avoid re-renders."
**Follow-up:** none
**Verdict:** GOOD
**Scores:** Technical 8/10, Problem-solving 7/10, Communication 8/10, Relevance 9/10, Completeness 7/10
**Strengths:** Clear distinction; correct use cases.
**Improvements:** Could mention referential equality and dependency arrays.
**Notes:** Solid fundamentals; slightly shallow on edge cases.

### Question 2 (Technical — medium)
**Question:** How would you optimize a React list rendering 10,000 rows without virtualization libraries?
**Answer:** "I'd paginate or window the data manually, use `React.memo` on row components, avoid inline object props, and use `key` properly. Maybe use `requestIdleCallback` for chunked rendering."
**Follow-up:** none
**Verdict:** GOOD
**Scores:** Technical 8/10, Problem-solving 8/10, Communication 8/10, Relevance 8/10, Completeness 7/10
**Strengths:** Multiple valid strategies; mentions memoization and keys.
**Improvements:** Could mention measuring first, and `content-visibility` CSS.
**Notes:** Good practical thinking; lacks measurement emphasis.

### Question 3 (Behavioral — medium)
**Question:** Describe a time you disagreed with a teammate about a technical approach. How was it resolved?
**Answer:** "We disagreed on state management. I proposed Redux, they wanted Context. We listed pros/cons, prototyped both, and chose Context because the app was small. We stayed respectful."
**Follow-up:** none
**Verdict:** GOOD
**Scores:** Technical 7/10, Problem-solving 7/10, Communication 8/10, Relevance 8/10, Completeness 8/10
**Strengths:** STAR structure present; constructive resolution.
**Improvements:** Could quantify impact and mention follow-up.
**Notes:** Good behavioral answer; minor depth gap.

### Question 4 (Problem-solving — hard)
**Question:** Given an array of intervals, merge overlapping intervals and return the merged list. Explain your approach and complexity.
**Answer:** "Sort by start time, then iterate, merging when current.start <= last.end by updating last.end = max(last.end, current.end). Time complexity O(n log n) due to sorting, space O(n)."
**Follow-up:** none
**Verdict:** STRONG
**Scores:** Technical 9/10, Problem-solving 9/10, Communication 8/10, Relevance 9/10, Completeness 8/10
**Strengths:** Correct algorithm; complexity stated; edge cases implied.
**Improvements:** Could mention empty input and single interval.
**Notes:** Strong technical answer.

### Question 5 (Scenario — medium)
**Question:** A production page's LCP jumped from 1.2s to 4.5s after a release. Walk through your debugging process.
**Answer:** "I'd check the release diff, run Lighthouse, inspect the network waterfall, check for large images or blocking scripts, review recent dependency changes, and bisect if needed. Then fix and verify with metrics."
**Follow-up:** none
**Verdict:** GOOD
**Scores:** Technical 7/10, Problem-solving 8/10, Communication 8/10, Relevance 9/10, Completeness 7/10
**Strengths:** Systematic debugging; mentions metrics.
**Improvements:** Could mention RUM data and rollback criteria.
**Notes:** Good process; lacks monitoring/rollback depth.

### Question 6 (Behavioral — medium)
**Question:** Tell me about a time you improved accessibility in a product.
**Answer:** "I added keyboard navigation and ARIA labels to a modal, tested with a screen reader, and added axe checks in CI. It reduced accessibility issues by 40%."
**Follow-up:** none
**Verdict:** GOOD
**Scores:** Technical 7/10, Problem-solving 7/10, Communication 9/10, Relevance 9/10, Completeness 8/10
**Strengths:** Concrete impact; includes testing and CI.
**Improvements:** Could mention WCAG criteria.
**Notes:** Strong practical example; minor standards gap.

---

## Additional examples: weak vs strong answers

### Weak answer example
**Question:** Explain closure in JavaScript.
**Answer:** "It's when a function remembers variables."
**Verdict:** WEAK
**Scores:** Technical 3/10, Problem-solving 2/10, Communication 4/10, Relevance 6/10, Completeness 2/10
**Notes:** Insufficient depth; no example or scope explanation.

### Strong answer example
**Question:** Explain closure in JavaScript.
**Answer:** "A closure is a function that retains access to its lexical scope even when executed outside that scope. For example, a counter factory returns a function that increments a private variable. This enables data privacy and partial application."
**Verdict:** STRONG
**Scores:** Technical 9/10, Problem-solving 8/10, Communication 9/10, Relevance 9/10, Completeness 9/10
**Notes:** Accurate, includes example and use case.

---

## Per-dimension averages (6 questions)
- Technical accuracy: 7.7 (46/6)
- Problem-solving: 7.7 (46/6)
- Communication: 8.2 (49/6)
- Relevance: 8.7 (52/6)
- Completeness: 7.5 (45/6)

Final weighted score: 78.7/100 (Nearly Ready). See sample-feedback.md.