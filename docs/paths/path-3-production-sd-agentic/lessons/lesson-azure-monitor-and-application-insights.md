---
contentType: lesson
lessonId: lesson-azure-monitor-and-application-insights
pathId: path-3
moduleId: module-observability
title: Azure Monitor & Application Insights
objectives:
  - 'Metrics, logs and traces'
  - 'Application Insights for requests, dependencies and exceptions'
  - Workbooks and dashboards
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Azure Monitor & Application Insights

Module: [Observability](../modules/module-observability.md)

_Where this fits: This module begins with azure monitor & application insights, setting the foundation for everything that follows in observability. Focus on understanding the reasoning first, then map each idea to your project work._

Azure Monitor and Application Insights collect metrics, logs and traces from your systems. They are how you see what production is doing.

## Key concepts

- Metrics, logs and traces
- Application Insights for requests, dependencies and exceptions
- Workbooks and dashboards

## Diagram

**Azure Monitor And Application Insights.** Visual map for Azure Monitor And Application Insights: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nAzure Monitor And Application Insights]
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

### Real-world example: Azure Monitor & Application Insights

In observability, teams use azure monitor & application insights to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build a dashboard for your service showing latency, traffic, errors and saturation, the four golden signals.

## Common mistakes

- Dashboards with dozens of charts nobody reads
- Collecting telemetry without ever looking at it

## Check your understanding

1. What are the four golden signals?
2. What is the difference between a metric and a log?

## Learn more from official sources

- [Azure Monitor documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** azure monitor & application insights, observability, azure monitor & application insights best practices, azure monitor & application insights design patterns, azure monitor & application insights trade-offs, azure monitor & application insights implementation checklist.

**Further reading:**

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [GitHub Docs](https://docs.github.com/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)

Next: the module lab, [Instrument the service](../exercises/exercise-observability.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/azure-monitor-and-application-insights>
