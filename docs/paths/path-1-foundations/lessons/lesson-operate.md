---
contentType: lesson
lessonId: lesson-operate
pathId: path-1
moduleId: module-software-engineering-workflow
title: Operate
objectives:
  - Logs and monitoring show what the software is doing
  - Incidents are handled calmly and learned from
  - User feedback feeds the next plan
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Operate

Module: [Software engineering workflow](../modules/module-software-engineering-workflow.md)

_Where this fits: After deployment the software is live, and the work changes from building to running it. Operating closes the loop and feeds the next plan._

Operating means keeping software healthy after release: watching it, fixing problems and learning from users. Most of a product’s life is spent here.

## Key concepts

- Logs and monitoring show what the software is doing
- Incidents are handled calmly and learned from
- User feedback feeds the next plan

## Diagram

**Operating software after release.** Monitoring and user feedback show how the software behaves in real use, and feed the next round of planning.

```mermaid
flowchart LR
  live["Live software"]
  monitor["Monitoring<br/>logs and alerts"]
  feedback(["User feedback"])
  fix["Fix problems"]
  plan["Plan improvements"]
  live --> monitor --> fix --> live
  live --> feedback --> plan --> live
  class live service
  class monitor queue
  class feedback user
  class fix,plan client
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

### Ticket sales and IRCTC Tatkal

Booking sites see huge spikes at fixed times. Their teams watch dashboards and alerts during those minutes so they can react before users give up.

### Monitoring tools on each cloud

Azure Monitor, Amazon CloudWatch and Google Cloud Monitoring collect logs and metrics from running apps and alert the team when something goes wrong.

## Try it

List three signals that would tell you a college results website is in trouble on results day.

## Common mistakes

- Shipping and forgetting
- Finding out about problems from angry users

## Check your understanding

1. What does ‘operate’ involve?
2. How does operating feed back into planning?

## Learn more from official sources

- [Operational excellence (Azure Well-Architected)](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/)

## Explore further

**Monitoring tools on each cloud**

| Cloud | Metrics and logs | Application monitoring |
| --- | --- | --- |
| Azure | Azure Monitor | Application Insights |
| AWS | CloudWatch | CloudWatch Application Signals, X-Ray |
| Google Cloud | Cloud Monitoring and Cloud Logging | Cloud Trace |
| Any cloud | OpenTelemetry with Grafana or Prometheus | OpenTelemetry tracing |

**Words to search for:** monitoring, observability, incident, on-call, SLA and SLO, uptime, postmortem, site reliability engineering (SRE).

**Further reading:**

- [Site Reliability Engineering book (Google)](https://sre.google/sre-book/table-of-contents/)
- [Azure Monitor overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/overview)
- [What is observability? (OpenTelemetry)](https://opentelemetry.io/docs/concepts/observability-primer/)

Next: the module lab, [Trace the lifecycle of a feature](../exercises/exercise-software-engineering-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/operate>
