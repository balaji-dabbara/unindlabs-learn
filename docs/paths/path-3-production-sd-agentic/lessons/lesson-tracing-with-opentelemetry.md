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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Tracing with OpenTelemetry

Module: [Observability](../modules/module-observability.md)

Distributed tracing follows a single request across services. OpenTelemetry is the open standard for producing those traces.

## Key concepts

- Traces, spans and context propagation
- Instrumenting .NET with OpenTelemetry
- Using traces to find where time is spent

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

Next: the module lab, [Instrument the service](../exercises/exercise-observability.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/tracing-with-opentelemetry>
