---
contentType: lesson
lessonId: lesson-code-review
pathId: path-2
moduleId: module-git-and-collaboration
title: Code review
objectives:
  - 'Reviewing for correctness, design, tests and readability'
  - Distinguishing blocking issues from suggestions
  - Reviewing promptly so the team keeps moving
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Code review

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

_Where this fits: After pull requests on github, this lesson moves to code review so you can apply the previous concept with more depth and better engineering judgment._

Reviewing code is a core engineering skill. A good reviewer finds real problems, explains them clearly and helps the author improve.

## Key concepts

- Reviewing for correctness, design, tests and readability
- Distinguishing blocking issues from suggestions
- Reviewing promptly so the team keeps moving

## Diagram

**Code Review.** Visual map for Code Review: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nCode Review]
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

### Real-world example: Code review

In git & collaboration, teams use code review to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Review two teammates’ pull requests. Label each comment as blocking, suggestion or question, and include at least one real defect or risk.

## Common mistakes

- Approving without reading
- Nitpicking style that a formatter should handle

## Check your understanding

1. What is the difference between a blocking comment and a suggestion?
2. What should a reviewer check first?

## Learn more from official sources

- [Reviewing changes in pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

## Explore further

**Words to search for:** code review, git & collaboration, code review best practices, code review design patterns, code review trade-offs, code review implementation checklist.

**Further reading:**

- [Architecture Decision Records](https://adr.github.io/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/code-review>
