---
contentType: lesson
lessonId: lesson-incident-drill
pathId: path-3
moduleId: module-capstone-delivery
title: Incident drill
objectives:
  - Injecting realistic failures
  - Running the incident with clear roles
  - Measuring time to detect and time to restore
estimatedEffort: about 50 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Incident drill

Module: [Capstone delivery](../modules/module-capstone-delivery.md)

_Where this fits: After go-live checklist, this lesson moves to incident drill so you can apply the previous concept with more depth and better engineering judgment._

An incident drill on your own capstone proves your monitoring, runbooks and team can handle failure before real users depend on it.

## Key concepts

- Injecting realistic failures
- Running the incident with clear roles
- Measuring time to detect and time to restore

## Diagram

**Incident Drill.** Injecting realistic failures; Running the incident with clear roles

```mermaid
sequenceDiagram
participant Controller as Drill controller
participant Service
participant OnCall as Incident team
participant Telemetry
Controller->>Service: Inject approved failure
Service->>Telemetry: Emit failure signals
Telemetry-->>OnCall: Alert
OnCall->>OnCall: Acknowledge, triage and assign roles
OnCall->>Service: Apply runbook mitigation
Service-->>Telemetry: Recovery signal
Telemetry-->>OnCall: Confirm service restored
OnCall->>Controller: Record detection and restore times
```

## In the real world

_Real products are simplified here to show the idea._

### Real-world example: Incident drill

In capstone delivery, teams use incident drill to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Run a drill on your capstone with an incident commander, a communicator and responders, and record time to detect and to restore.

## Common mistakes

- Drills so scripted they test nothing
- No roles, so everyone does everything

## Check your understanding

1. What roles does an incident need?
2. Why measure time to detect?

## Learn more from official sources

- [Azure Chaos Studio documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/chaos-studio/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** incident drill, capstone delivery, incident drill best practices, incident drill design patterns, incident drill trade-offs, incident drill implementation checklist.

**Further reading:**

- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [GitHub Docs](https://docs.github.com/)
- [SRE Book](https://sre.google/sre-book/table-of-contents/)

Next: the module lab, [Go-live readiness review](../exercises/exercise-capstone-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/incident-drill>
