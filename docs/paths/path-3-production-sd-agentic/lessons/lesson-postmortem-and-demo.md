---
contentType: lesson
lessonId: lesson-postmortem-and-demo
pathId: path-3
moduleId: module-capstone-delivery
title: Postmortem & demo
objectives:
  - Writing a blameless postmortem
  - Demoing the live system and its operations
  - Reflecting on what you would change
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Postmortem & demo

Module: [Capstone delivery](../modules/module-capstone-delivery.md)

_Where this fits: After incident drill, this lesson moves to postmortem & demo so you can apply the previous concept with more depth and better engineering judgment._

The capstone ends with a postmortem of your drill and a demo of the live system: proof that you can build and run software users depend on.

## Key concepts

- Writing a blameless postmortem
- Demoing the live system and its operations
- Reflecting on what you would change

## Diagram

**Postmortem And Demo.** Visual map for Postmortem And Demo: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nPostmortem And Demo]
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

### Real-world example: Postmortem & demo

In capstone delivery, teams use postmortem & demo to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Write the postmortem for your capstone drill and present a demo that shows the product, its dashboards and its runbooks.

## Common mistakes

- A demo that shows only features and not operations
- A postmortem with no actions

## Check your understanding

1. What should a capstone demo show besides features?
2. What makes a postmortem useful?

## Learn more from official sources

- [Site Reliability Engineering book](https://sre.google/sre-book/table-of-contents/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** postmortem & demo, capstone delivery, postmortem & demo best practices, postmortem & demo design patterns, postmortem & demo trade-offs, postmortem & demo implementation checklist.

**Further reading:**

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [GitHub Docs](https://docs.github.com/)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)

Next: the module lab, [Go-live readiness review](../exercises/exercise-capstone-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/postmortem-and-demo>
