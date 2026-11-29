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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Operate

Module: [Software engineering workflow](../modules/module-software-engineering-workflow.md)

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

Next: the module lab, [Trace the lifecycle of a feature](../exercises/exercise-software-engineering-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/operate>
