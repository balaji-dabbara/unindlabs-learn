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

**Alerting.** Alerting on symptoms, not causes; Thresholds, windows and severity

```mermaid
stateDiagram-v2
[*] --> Normal
Normal --> Pending: user-impact SLI breaches window
Pending --> Normal: signal recovers before duration
Pending --> Firing: breach persists
Firing --> Page: actionable and urgent
Firing --> Ticket: non-urgent trend
Page --> Acknowledged: on-call accepts
Acknowledged --> Resolved: mitigation verified
Resolved --> [*]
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
