---
contentType: lesson
lessonId: lesson-system-design-basics-for-interviews
pathId: path-2
moduleId: module-interview-readiness
title: System design basics for interviews
objectives:
  - Clarifying requirements and scale first
  - 'Sketching clients, APIs, databases and caches'
  - Discussing trade-offs and bottlenecks
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: System design basics for interviews

Module: [Interview readiness](../modules/module-interview-readiness.md)

_Where this fits: After complexity analysis (big o), this lesson moves to system design basics for interviews so you can apply the previous concept with more depth and better engineering judgment._

Junior interviews increasingly include simple system design. A clear structure shows you can think beyond a single function.

## Key concepts

- Clarifying requirements and scale first
- Sketching clients, APIs, databases and caches
- Discussing trade-offs and bottlenecks

## Diagram

**System Design Basics For Interviews.** Clarifying requirements and scale first; Sketching clients, APIs, databases and caches

```mermaid
flowchart LR
requirements[Clarify users, traffic and SLOs] --> client[Client]
client --> api[API gateway or service]
api --> cache[(Cache for repeat reads)]
api --> database[(Durable database)]
api --> queue[Queue for asynchronous work]
queue --> worker[Background worker]
worker --> database
api --> bottleneck[Name bottleneck and failure mode]
requirements --> tradeoff[Explain consistency, latency and availability trade-offs]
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

### Starting a URL shortener design from requirements

Before drawing services, a candidate asks whether links expire, how redirects behave and what traffic is expected. They sketch a write path, a highly read-heavy redirect path and durable key storage, then identify cache invalidation and abuse controls as trade-offs instead of assuming a hash map can serve production traffic.

## Try it

Design a URL shortener on a whiteboard in front of a peer: requirements, API, data model, scaling and one trade-off.

## Common mistakes

- Jumping to technologies before understanding requirements
- Designing for scale nobody asked for

## Check your understanding

1. What should you ask before designing?
2. Where would a cache help in a URL shortener?

## Learn more from official sources

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

## Explore further

**Words to search for:** system design basics for interviews, interview readiness, system design basics for interviews best practices, system design basics for interviews design patterns, system design basics for interviews trade-offs, system design basics for interviews implementation checklist.

**Further reading:**

- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)
- [Architecture Decision Records](https://adr.github.io/)

Next: the module lab, [Mock interview loop](../exercises/exercise-interview-readiness.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/system-design-basics-for-interviews>
