---
contentType: lesson
lessonId: lesson-design-review
pathId: path-3
moduleId: module-capstone-delivery
title: Design review
objectives:
  - 'Presenting requirements, design and alternatives'
  - Answering challenges with evidence
  - Recording decisions and follow-up actions
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Design review

Module: [Capstone delivery](../modules/module-capstone-delivery.md)

_Where this fits: This module begins with design review, setting the foundation for everything that follows in capstone delivery. Focus on understanding the reasoning first, then map each idea to your project work._

The capstone design review is a formal check that the design meets requirements and that its risks are understood before the build.

## Key concepts

- Presenting requirements, design and alternatives
- Answering challenges with evidence
- Recording decisions and follow-up actions

## Diagram

**Design Review.** Visual map for Design Review: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nDesign Review]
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

### Real-world example: Design review

In capstone delivery, teams use design review to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Present your capstone design to mentors, record every question and decision, and update the design document afterwards.

## Common mistakes

- Defending the design instead of exploring concerns
- Decisions made in the room and never written down

## Check your understanding

1. What should a design review produce?
2. How should you respond to a challenge you cannot answer?

## Learn more from official sources

- [Azure Well-Architected Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/well-architected/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** design review, capstone delivery, design review best practices, design review design patterns, design review trade-offs, design review implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Go-live readiness review](../exercises/exercise-capstone-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/design-review>
