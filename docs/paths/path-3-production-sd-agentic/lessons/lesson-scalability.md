---
contentType: lesson
lessonId: lesson-scalability
pathId: path-3
moduleId: module-reliability-engineering
title: Scalability
objectives:
  - Stateless services and horizontal scaling
  - Partitioning and sharding data
  - Backpressure and rate limiting
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Scalability

Module: [Reliability engineering](../modules/module-reliability-engineering.md)

_Where this fits: After capacity planning, this lesson moves to scalability so you can apply the previous concept with more depth and better engineering judgment._

A scalable system handles more load by adding resources rather than by being rewritten. Statelessness and partitioning are the main techniques.

## Key concepts

- Stateless services and horizontal scaling
- Partitioning and sharding data
- Backpressure and rate limiting

## Diagram

**Scalability.** Visual map for Scalability: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nScalability]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: Scalability

In reliability engineering, teams use scalability to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Find one piece of in-memory state in your service that blocks scaling out, move it to a shared store and prove two instances work together.

## Common mistakes

- Session state stored in one server’s memory
- Hot partitions that take all the traffic

## Check your understanding

1. Why do stateless services scale more easily?
2. What is backpressure?

## Learn more from official sources

- [Azure Well-Architected Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/well-architected/)
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** scalability, reliability engineering, scalability best practices, scalability design patterns, scalability trade-offs, scalability implementation checklist.

**Further reading:**

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Azure Load Testing docs](https://learn.microsoft.com/en-us/azure/load-testing/)

Next: the module lab, [SLOs and load testing](../exercises/exercise-reliability-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/scalability>
