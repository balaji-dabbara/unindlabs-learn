---
contentType: lesson
lessonId: lesson-background-services
pathId: path-1
moduleId: module-types-of-applications
title: Background services
objectives:
  - 'They run continuously or on a schedule, not in response to a click'
  - They often take work from a queue
  - In .NET they are built as worker services
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Background services

Module: [Types of applications](../modules/module-types-of-applications.md)

Background services run without a user watching: sending emails, resizing images or cleaning up old data on a schedule. They keep applications responsive by doing slow work out of sight.

## Key concepts

- They run continuously or on a schedule, not in response to a click
- They often take work from a queue
- In .NET they are built as worker services

## Diagram

**A background service.** The web app puts slow jobs on a queue and answers the user straight away. A background worker picks up the jobs and does the work.

```mermaid
flowchart LR
  user(["Student"])
  web["Web app"]
  queue[["Job queue"]]
  worker["Background worker"]
  email["Email service"]
  user -->|"upload assignment"| web
  web -->|"add job"| queue
  web -.->|"Received!"| user
  queue -->|"next job"| worker
  worker -->|"send confirmation"| email
  class user user
  class web client
  class queue queue
  class worker service
  class email external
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

List three jobs a college portal might do in the background, and say when each one runs.

## Common mistakes

- Doing slow work while the user waits
- Forgetting to log what background jobs did

## Check your understanding

1. Why move slow work into a background service?
2. How does a background job know there is work to do?

## Learn more from official sources

- [Worker services in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/extensions/workers)

Next: the module lab, [Classify real software](../exercises/exercise-types-of-applications.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/background-services>
