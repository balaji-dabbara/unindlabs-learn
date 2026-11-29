---
contentType: lesson
lessonId: lesson-structured-logging-and-kql
pathId: path-3
moduleId: module-observability
title: Structured logging & KQL
objectives:
  - Structured log fields and correlation ids
  - 'KQL basics: `where`, `summarize`, `project` and `render`'
  - Log levels and what not to log
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Structured logging & KQL

Module: [Observability](../modules/module-observability.md)

_Where this fits: After azure monitor & application insights, this lesson moves to structured logging & kql so you can apply the previous concept with more depth and better engineering judgment._

Structured logs are searchable data, not just text. KQL lets you query them to answer questions quickly during an incident.

## Key concepts

- Structured log fields and correlation ids
- KQL basics: `where`, `summarize`, `project` and `render`
- Log levels and what not to log

## Diagram

**Structured Logging And KQL.** Visual map for Structured Logging And KQL: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nStructured Logging And KQL]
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

### Real-world example: Structured logging & KQL

In observability, teams use structured logging & kql to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Write KQL queries that find the slowest endpoints, the most common exceptions and every log line for one failed request.

## Common mistakes

- Logging secrets or personal data
- String-formatted logs that cannot be filtered

## Check your understanding

1. Why use structured logs?
2. What does `summarize` do in KQL?

## Learn more from official sources

- [Kusto Query Language (Microsoft Learn)](https://learn.microsoft.com/en-us/kusto/query/)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)

## Explore further

**Words to search for:** structured logging & kql, observability, structured logging & kql best practices, structured logging & kql design patterns, structured logging & kql trade-offs, structured logging & kql implementation checklist.

**Further reading:**

- [Azure AI Search documentation](https://learn.microsoft.com/en-us/azure/search/)
- [GitHub Docs](https://docs.github.com/)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)

Next: the module lab, [Instrument the service](../exercises/exercise-observability.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/structured-logging-and-kql>
