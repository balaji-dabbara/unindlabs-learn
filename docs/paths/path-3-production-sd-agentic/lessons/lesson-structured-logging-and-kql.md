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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Structured logging & KQL

Module: [Observability](../modules/module-observability.md)

Structured logs are searchable data, not just text. KQL lets you query them to answer questions quickly during an incident.

## Key concepts

- Structured log fields and correlation ids
- KQL basics: `where`, `summarize`, `project` and `render`
- Log levels and what not to log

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

Next: the module lab, [Instrument the service](../exercises/exercise-observability.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/structured-logging-and-kql>
