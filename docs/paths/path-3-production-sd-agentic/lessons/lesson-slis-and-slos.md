---
contentType: lesson
lessonId: lesson-slis-and-slos
pathId: path-3
moduleId: module-reliability-engineering
title: SLIs & SLOs
objectives:
  - Choosing SLIs such as availability and latency for a user journey
  - Setting realistic SLOs
  - SLOs versus SLAs
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: SLIs & SLOs

Module: [Reliability engineering](../modules/module-reliability-engineering.md)

_Where this fits: This module begins with slis & slos, setting the foundation for everything that follows in reliability engineering. Focus on understanding the reasoning first, then map each idea to your project work._

Service level indicators measure what users experience; objectives set the target. Together they define what reliable means for your service.

## Key concepts

- Choosing SLIs such as availability and latency for a user journey
- Setting realistic SLOs
- SLOs versus SLAs

## Diagram

**Slis And Slos.** Visual map for Slis And Slos: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nSlis And Slos]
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

### Real-world example: SLIs & SLOs

In reliability engineering, teams use slis & slos to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Define SLIs and SLOs for booking and browsing, measure them from your telemetry and show your current performance against each.

## Common mistakes

- Aiming for 100% reliability
- SLIs that measure servers rather than users

## Check your understanding

1. What is the difference between an SLO and an SLA?
2. Why not aim for 100%?

## Learn more from official sources

- [The Site Reliability Workbook](https://sre.google/workbook/table-of-contents/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** slis & slos, reliability engineering, slis & slos best practices, slis & slos design patterns, slis & slos trade-offs, slis & slos implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)

Next: the module lab, [SLOs and load testing](../exercises/exercise-reliability-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/slis-and-slos>
