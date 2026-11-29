---
contentType: lesson
lessonId: lesson-go-live-checklist
pathId: path-3
moduleId: module-capstone-delivery
title: Go-live checklist
objectives:
  - Production readiness review items
  - 'Evidence for each item, not just a tick'
  - Owners for open risks
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Go-live checklist

Module: [Capstone delivery](../modules/module-capstone-delivery.md)

_Where this fits: After build & release, this lesson moves to go-live checklist so you can apply the previous concept with more depth and better engineering judgment._

A go-live checklist makes sure nothing important is forgotten: monitoring, alerts, runbooks, security, rollback and evaluations.

## Key concepts

- Production readiness review items
- Evidence for each item, not just a tick
- Owners for open risks

## Diagram

**Go Live Checklist.** Production readiness review items; Evidence for each item, not just a tick

```mermaid
flowchart TD
service[Production candidate] --> identity[Identity, access and secret review]
service --> reliability[Health probes, SLOs and alerts]
service --> recovery[Backup and restore evidence]
service --> security[Threat and dependency review]
service --> operations[Runbooks and on-call owner]
identity --> gate{Evidence complete?}
reliability --> gate
recovery --> gate
security --> gate
operations --> gate
gate -->|yes| launch[Authorised go-live]
gate -->|no| risks[Assign owner and close critical risks]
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

### Real-world example: Go-live checklist

In capstone delivery, teams use go-live checklist to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Complete a go-live checklist for your capstone with evidence linked for every item and an owner for every open risk.

## Common mistakes

- Ticking items without evidence
- Going live with blocking risks open

## Check your understanding

1. What evidence proves alerts work?
2. What should happen to open risks?

## Learn more from official sources

- [Azure Well-Architected Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)

## Explore further

**Words to search for:** go-live checklist, capstone delivery, go-live checklist best practices, go-live checklist design patterns, go-live checklist trade-offs, go-live checklist implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- [OWASP](https://owasp.org/)

Next: the module lab, [Go-live readiness review](../exercises/exercise-capstone-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/go-live-checklist>
