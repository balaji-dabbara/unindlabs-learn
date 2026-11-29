---
contentType: lesson
lessonId: lesson-branching-strategies
pathId: path-2
moduleId: module-git-and-collaboration
title: Branching strategies
objectives:
  - Trunk-based development and short-lived feature branches
  - Naming branches after issues
  - Keeping `main` always releasable
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Branching strategies

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

_Where this fits: This module begins with branching strategies, setting the foundation for everything that follows in git & collaboration. Focus on understanding the reasoning first, then map each idea to your project work._

A branching strategy is the team’s agreement on how changes flow into `main`. Simple trunk-based development with short branches suits most teams.

## Key concepts

- Trunk-based development and short-lived feature branches
- Naming branches after issues
- Keeping `main` always releasable

## Diagram

**Branching Strategies.** Visual map for Branching Strategies: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nBranching Strategies]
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

### Real-world example: Branching strategies

In git & collaboration, teams use branching strategies to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Agree a branching strategy with your team, write it in CONTRIBUTING.md and use it for the next three features.

## Common mistakes

- Long-lived branches that drift far from `main`
- Too many branch types for a small team

## Check your understanding

1. What is trunk-based development?
2. Why keep branches short-lived?

## Learn more from official sources

- [Pro Git: branching workflows](https://git-scm.com/book/en/v2)
- [Git documentation](https://git-scm.com/doc)

## Explore further

**Words to search for:** branching strategies, git & collaboration, branching strategies best practices, branching strategies design patterns, branching strategies trade-offs, branching strategies implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/branching-strategies>
