---
contentType: lesson
lessonId: lesson-rollbacks
pathId: path-3
moduleId: module-ci-cd-pipelines
title: Rollbacks
objectives:
  - Rolling back code versus rolling forward with a fix
  - Database changes that stay backwards compatible
  - Practising rollbacks before you need them
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Rollbacks

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

_Where this fits: After release strategies, this lesson moves to rollbacks so you can apply the previous concept with more depth and better engineering judgment._

Every release needs a way back. Fast, practised rollbacks turn a bad release from an outage into a short blip.

## Key concepts

- Rolling back code versus rolling forward with a fix
- Database changes that stay backwards compatible
- Practising rollbacks before you need them

## Diagram

**Rollbacks.** Visual map for Rollbacks: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nRollbacks]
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

### Real-world example: Rollbacks

In ci/cd pipelines, teams use rollbacks to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Release a deliberately broken version and roll it back through your pipeline. Record how long it took and what you would automate.

## Common mistakes

- Database migrations that make rollback impossible
- Rollback steps that exist only in someone’s head

## Check your understanding

1. When is rolling forward better than rolling back?
2. How do you keep migrations rollback-safe?

## Learn more from official sources

- [Site Reliability Engineering book](https://sre.google/sre-book/table-of-contents/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** rollbacks, ci/cd pipelines, rollbacks best practices, rollbacks design patterns, rollbacks trade-offs, rollbacks implementation checklist.

**Further reading:**

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [GitHub Docs](https://docs.github.com/)
- [Martin Fowler](https://martinfowler.com/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/rollbacks>
