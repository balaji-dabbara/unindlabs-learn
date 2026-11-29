---
contentType: project-brief
projectId: project-observability-for-a-live-service
pathId: path-3
title: Observability for a live service
problemStatement: 'The ticketing service is live, and the team needs to know it is healthy before customers complain. Give it dashboards, alerts and runbooks that make problems visible and fixable.'
deliverables:
  - 'Structured logs, metrics and traces across services'
  - A golden-signals dashboard and symptom-based alerts
  - Runbooks linked from every alert
evaluationCriteria:
  - One request can be followed across services
  - Alerts fire on user-facing symptoms and link to runbooks
  - SLOs are measured from real telemetry
  - A teammate can follow each runbook without help
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Observability for a live service

Milestone project for [Operate in production](../milestones/milestone-operate.md), reviewed by a mentor before you move on.

## Problem

The ticketing service is live, and the team needs to know it is healthy before customers complain. Give it dashboards, alerts and runbooks that make problems visible and fixable.

## Deliverables

- Structured logs, metrics and traces across services
- A golden-signals dashboard and symptom-based alerts
- Runbooks linked from every alert

## How it is assessed

- One request can be followed across services
- Alerts fire on user-facing symptoms and link to runbooks
- SLOs are measured from real telemetry
- A teammate can follow each runbook without help

## Modules that prepare you

- [Observability](../modules/module-observability.md), lab [Instrument the service](../exercises/exercise-observability.md)
- [Reliability engineering](../modules/module-reliability-engineering.md), lab [SLOs and load testing](../exercises/exercise-reliability-engineering.md)
- [Incident management](../modules/module-incident-management.md), lab [Incident drill](../exercises/exercise-incident-management.md)
