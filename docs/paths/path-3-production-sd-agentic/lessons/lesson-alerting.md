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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Alerting

Module: [Observability](../modules/module-observability.md)

Good alerts wake people only for problems users would notice. Bad alerts cause fatigue, and real incidents get missed.

## Key concepts

- Alerting on symptoms, not causes
- Thresholds, windows and severity
- Every alert has a runbook and an owner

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

Next: the module lab, [Instrument the service](../exercises/exercise-observability.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/alerting>
