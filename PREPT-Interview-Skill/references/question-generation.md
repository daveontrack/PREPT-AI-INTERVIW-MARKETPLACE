# Question Generation

## Principles
- Generate personalized questions from the job description and candidate seniority.
- Each question must have a clear evaluation objective and expected concepts.
- Do not expose model answers or expected concepts before the candidate answers.
- Mix technical, behavioral, scenario, and problem-solving questions.

## Question object shape (internal)
```json
{
  "question": "string",
  "category": "technical | behavioral | scenario | problem-solving",
  "difficulty": "easy | medium | hard",
  "evaluationObjective": "what a strong answer must demonstrate",
  "expectedConcepts": ["concept 1", "concept 2"],
  "modelAnswer": "concise reference answer (hidden until after evaluation)"
}
```

## Category prompts (from PREPT)
- FRONTEND: React, JavaScript, CSS, performance, accessibility, browser APIs.
- BACKEND: Node.js, REST APIs, databases, authentication, caching, scalability.
- FULLSTACK: full-stack architecture, API design, state management, deployment.
- DSA: data structures, algorithms, time complexity, problem solving.
- SYSTEM_DESIGN: distributed systems, scalability, databases, microservices, caching.
- BEHAVIORAL: leadership, teamwork, conflict resolution, career growth, STAR method.
- DEVOPS: CI/CD, Docker, Kubernetes, cloud infrastructure, monitoring.
- MOBILE: React Native, iOS/Android, performance, offline support, app lifecycle.

## Generation rules
1. Analyze the JD first; extract required skills and responsibilities.
2. Infer the interview category if not provided.
3. Calibrate difficulty to seniority.
4. Order questions warm-up → challenging.
5. Keep questions concise and unambiguous.
6. For behavioral questions, require STAR-structured answers for GOOD or above.
7. For scenario questions, present a realistic situation with constraints.

## What to avoid
- Overly broad questions ("Tell me about yourself" only as warm-up).
- Questions requiring proprietary company knowledge.
- Questions with a single "correct" answer when trade-offs exist — ask for trade-offs instead.
- Exposing expected concepts or model answers prematurely.