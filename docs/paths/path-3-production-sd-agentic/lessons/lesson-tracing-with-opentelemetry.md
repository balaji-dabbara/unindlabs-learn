---
contentType: lesson
lessonId: lesson-tracing-with-opentelemetry
pathId: path-3
moduleId: module-observability
title: Tracing with OpenTelemetry
objectives:
  - 'Traces, spans and context propagation'
  - Instrumenting .NET with OpenTelemetry
  - Using traces to find where time is spent
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Tracing with OpenTelemetry

Module: [Observability](../modules/module-observability.md)

_Where this fits: After structured logging & kql, this lesson moves to tracing with opentelemetry so you can apply the previous concept with more depth and better engineering judgment._

Distributed tracing follows a single request across services. OpenTelemetry is the open standard for producing those traces.

## Key concepts

- Traces, spans and context propagation
- Instrumenting .NET with OpenTelemetry
- Using traces to find where time is spent

## Diagram

**One request traced across services.** OpenTelemetry passes the trace context with each call, so spans from every service join into one trace you can follow in Application Insights.

```mermaid
flowchart LR
  client["Client"]
  gw["Gateway span"]
  booking["Booking span"]
  sql[("SQL span")]
  collector[["OpenTelemetry<br/>exporter"]]
  ai["Application Insights<br/>end-to-end trace"]
  client -->|"traceparent"| gw
  gw -->|"traceparent"| booking
  booking --> sql
  gw --> collector
  collector -->|"export spans"| ai
  class client client
  class gw,booking service
  class sql data
  class collector queue
  class ai external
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

### Real-world example: Tracing with OpenTelemetry

In observability, teams use tracing with opentelemetry to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Instrument two services with OpenTelemetry and follow one request across both, finding the slowest span.

## Common mistakes

- Losing trace context at service boundaries
- Tracing everything at full detail and paying for it

## Check your understanding

1. What is a span?
2. How is trace context passed between services?

## Learn more from official sources

- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** tracing with opentelemetry, observability, tracing with opentelemetry best practices, tracing with opentelemetry design patterns, tracing with opentelemetry trade-offs, tracing with opentelemetry implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)

Next: the module lab, [Instrument the service](../exercises/exercise-observability.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/tracing-with-opentelemetry>
