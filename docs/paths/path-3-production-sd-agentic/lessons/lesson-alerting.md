---
contentType: lesson
lessonId: lesson-alerting
pathId: path-3
moduleId: module-observability
title: Alerting
objectives:
  - 'Alerting on symptoms, not causes'
  - 'Thresholds, windows and severity'
  - Every alert has a runbook and an owner
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Alerting

Module: [Observability](../modules/module-observability.md)

_Where this fits: After tracing with opentelemetry, this lesson moves to alerting so you can apply the previous concept with more depth and better engineering judgment._

Good alerts wake people only for problems users would notice. Bad alerts cause fatigue, and real incidents get missed.

## Key concepts

- Alerting on symptoms, not causes
- Thresholds, windows and severity
- Every alert has a runbook and an owner

## Diagram

**Alerting.** Visual map for Alerting: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nAlerting]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: Alerting

In observability, teams use alerting to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Create alerts for error rate and latency on your service, each with a runbook link, and test that they fire and resolve.

## Common mistakes

- Alerts on every CPU spike
- Alerts nobody owns

## Check your understanding

1. Why alert on symptoms?
2. What should every alert include?

## Learn more from official sources

- [Site Reliability Engineering: monitoring](https://sre.google/sre-book/table-of-contents/)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** alerting, observability, alerting best practices, alerting design patterns, alerting trade-offs, alerting implementation checklist.

**Further reading:**

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)

Next: the module lab, [Instrument the service](../exercises/exercise-observability.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/alerting>
