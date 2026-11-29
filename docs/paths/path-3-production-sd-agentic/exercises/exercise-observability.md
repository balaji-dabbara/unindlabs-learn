---
contentType: exercise
exerciseId: exercise-observability
pathId: path-3
moduleId: module-observability
title: Instrument the service
task: Make your service explain itself when something goes wrong.
acceptanceCriteria:
  - One request can be followed across services by its trace id.
  - The dashboard shows at a glance whether the service is healthy.
  - Every alert links to a runbook.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Instrument the service

Module: [Observability](../modules/module-observability.md)

Make your service explain itself when something goes wrong.

## Tasks

1. Add structured logs, metrics and OpenTelemetry traces.
2. Build a dashboard for the four golden signals: latency, traffic, errors and saturation.
3. Write KQL queries that find the slowest endpoints and the most common errors.
4. Create alerts on user-facing symptoms, not internal causes.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- One request can be followed across services by its trace id.
- The dashboard shows at a glance whether the service is healthy.
- Every alert links to a runbook.

## Estimated time

About 4 h 45 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add synthetic availability tests.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/observability>
