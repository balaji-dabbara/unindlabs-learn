---
contentType: lesson
lessonId: lesson-requirements-and-trade-offs
pathId: path-3
moduleId: module-system-design-and-architecture
title: Requirements & trade-offs
objectives:
  - Functional and non-functional requirements
  - Turning vague goals into measurable targets
  - 'Making trade-offs explicit, such as consistency versus availability'
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Requirements & trade-offs

Module: [System design & architecture](../modules/module-system-design-and-architecture.md)

_Where this fits: This module begins with requirements & trade-offs, setting the foundation for everything that follows in system design & architecture. Focus on understanding the reasoning first, then map each idea to your project work._

Architecture starts with requirements, especially the non-functional ones: load, latency, availability, cost and security. Every design decision trades one quality for another.

## Key concepts

- Functional and non-functional requirements
- Turning vague goals into measurable targets
- Making trade-offs explicit, such as consistency versus availability

## Diagram

**Requirements And Trade Offs.** Visual map for Requirements And Trade Offs: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nRequirements And Trade Offs]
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

### Real-world example: Requirements & trade-offs

In system design & architecture, teams use requirements & trade-offs to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Write requirements for a ticket-booking system with numeric targets for peak load, latency and availability, and list three trade-offs the design will have to make.

## Common mistakes

- Designing before you know the load and availability needs
- Targets such as ‘fast’ that cannot be measured

## Check your understanding

1. Why do non-functional requirements drive architecture?
2. Give an example of a trade-off between two qualities.

## Learn more from official sources

- [Azure Well-Architected Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/well-architected/)
- [Architecture Decision Records](https://adr.github.io/)

## Explore further

**Words to search for:** requirements & trade-offs, system design & architecture, requirements & trade-offs best practices, requirements & trade-offs design patterns, requirements & trade-offs trade-offs, requirements & trade-offs implementation checklist.

**Further reading:**

- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)
- [Martin Fowler](https://martinfowler.com/)
- [The C4 model](https://c4model.com/)

Next: the module lab, [Architecture review](../exercises/exercise-system-design-and-architecture.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/requirements-and-trade-offs>
