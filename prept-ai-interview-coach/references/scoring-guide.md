# Scoring Guide

## Weights

| Dimension | Weight |
|---|---|
| Technical accuracy | 0.30 |
| Problem-solving | 0.25 |
| Relevance | 0.20 |
| Communication | 0.15 |
| Practical understanding | 0.10 |

Weights sum to 1.00.

## Per-question calculation

For a question with dimension scores (each 0–10):

```
q = 0.30*technical + 0.25*problemSolving + 0.20*relevance + 0.15*communication + 0.10*practical
q_100 = round(q * 10)
```

## Overall score

```
overall = round( mean( q_100 for each answered question ) )
```

If the candidate answered fewer than the planned questions, compute over answered questions and note the reduced sample in the report.

If zero questions were answered, overall = 0 and the report states insufficient evidence.

## Dimension averages

For the report, also compute per-dimension averages across answered questions:

```
avg_technical = mean(technical)  (0–10, one decimal)
...
```

## Readiness bands

| Overall score | Band |
|---|---|
| 85–100 | Interview Ready |
| 70–84 | Nearly Ready |
| 50–69 | Needs Practice |
| 0–49 | Not Yet Ready |

## Worked example

Question 1 (technical, mid-level):

- Technical accuracy: 8
- Problem-solving: 7
- Relevance: 9
- Communication: 7
- Practical understanding: 6

```
q = 0.30*8 + 0.25*7 + 0.20*9 + 0.15*7 + 0.10*6
  = 2.4 + 1.75 + 1.8 + 1.05 + 0.6 = 7.6
q_100 = 76
```

Verdict: GOOD (6.0–7.9).

## Rounding

- Per-question weighted score: round to nearest integer (0–100).
- Overall: round to nearest integer.
- Dimension averages: one decimal place.

## Optional helper

`scripts/calculate-score.js` computes these values from a JSON input. See that file for usage. It is optional; the coach may compute by hand.

## Honesty

- Do not adjust scores to be nicer. Honest, specific, actionable feedback is more valuable than inflated scores.
- Always explain the reason behind each score in one line.
---
