---
contentType: lesson
lessonId: lesson-troubleshooting
pathId: path-3
moduleId: module-incident-management
title: Troubleshooting
objectives:
  - 'Mitigate first, then find the root cause'
  - 'Hypothesis, test, conclude'
  - Recent changes as prime suspects
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Troubleshooting

Module: [Incident management](../modules/module-incident-management.md)

_Where this fits: After runbooks, this lesson moves to troubleshooting so you can apply the previous concept with more depth and better engineering judgment._

Troubleshooting is a method, not luck. Forming and testing hypotheses with data gets you to the cause faster than guessing.

## Key concepts

- Mitigate first, then find the root cause
- Hypothesis, test, conclude
- Recent changes as prime suspects

## Diagram

**Troubleshooting.** Mitigate first, then find the root cause; Hypothesis, test, conclude

```mermaid
flowchart TD
symptom[Observed symptom] --> scope[Measure affected users and components]
scope --> timeline[Check recent deploys and dependency health]
timeline --> hypothesis[State one testable hypothesis]
hypothesis --> test[Run a safe discriminating test]
test -->|supported| mitigate[Mitigate user impact]
test -->|rejected| hypothesis
mitigate --> verify[Verify recovery with telemetry]
verify --> rootCause[Investigate root cause after stabilisation]
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## In the real world

_Real products are simplified here to show the idea._

### Real-world example: Troubleshooting

In incident management, teams use troubleshooting to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Diagnose a fault your mentor injects using only dashboards, logs and traces. Record each hypothesis and the evidence that ruled it in or out.

## Common mistakes

- Changing many things at once
- Chasing the root cause while users are still affected

## Check your understanding

1. Why mitigate before finding the root cause?
2. Why look at recent changes first?

## Learn more from official sources

- [Site Reliability Engineering book](https://sre.google/sre-book/table-of-contents/)
- [Azure Load Testing docs](https://learn.microsoft.com/en-us/azure/load-testing/)

## Explore further

**Words to search for:** troubleshooting, incident management, troubleshooting best practices, troubleshooting design patterns, troubleshooting trade-offs, troubleshooting implementation checklist.

**Further reading:**

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [GitHub Docs](https://docs.github.com/)
- [OWASP](https://owasp.org/)

Next: the module lab, [Incident drill](../exercises/exercise-incident-management.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/troubleshooting>
