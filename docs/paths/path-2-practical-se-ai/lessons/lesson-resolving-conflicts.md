---
contentType: lesson
lessonId: lesson-resolving-conflicts
pathId: path-2
moduleId: module-git-and-collaboration
title: Resolving conflicts
objectives:
  - Merge versus rebase and their effect on history
  - Resolving conflicts and re-running tests
  - Never rewriting shared history
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Resolving conflicts

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

_Where this fits: After code review, this lesson moves to resolving conflicts so you can apply the previous concept with more depth and better engineering judgment._

In a busy team, conflicts are normal. Resolving them with rebase or merge while keeping history readable is part of the job.

## Key concepts

- Merge versus rebase and their effect on history
- Resolving conflicts and re-running tests
- Never rewriting shared history

## Diagram

**Resolving Conflicts.** Visual map for Resolving Conflicts: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nResolving Conflicts]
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

### Real-world example: Resolving conflicts

In git & collaboration, teams use resolving conflicts to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Rebase your feature branch on the latest `main`, resolve the conflicts, run the tests and push with `--force-with-lease`.

## Common mistakes

- Force-pushing over a teammate’s work
- Resolving conflicts without running the tests

## Check your understanding

1. When is rebasing unsafe?
2. What does `--force-with-lease` protect against?

## Learn more from official sources

- [Pro Git: rebasing](https://git-scm.com/book/en/v2)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

## Explore further

**Words to search for:** resolving conflicts, git & collaboration, resolving conflicts best practices, resolving conflicts design patterns, resolving conflicts trade-offs, resolving conflicts implementation checklist.

**Further reading:**

- [Git documentation](https://git-scm.com/doc)
- [Architecture Decision Records](https://adr.github.io/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/resolving-conflicts>
