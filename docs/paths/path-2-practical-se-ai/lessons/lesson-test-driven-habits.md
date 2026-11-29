---
contentType: lesson
lessonId: lesson-test-driven-habits
pathId: path-2
moduleId: module-testing-and-quality
title: Test-driven habits
objectives:
  - 'Red, green, refactor'
  - Writing the smallest test that fails for the right reason
  - Using tests to drive simple design
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Test-driven habits

Module: [Testing & quality](../modules/module-testing-and-quality.md)

_Where this fits: After linting & formatting, this lesson moves to test-driven habits so you can apply the previous concept with more depth and better engineering judgment._

Writing a failing test first clarifies what you are building and gives you a safety net as you go. Even if you do not always work test-first, the habit improves design.

## Key concepts

- Red, green, refactor
- Writing the smallest test that fails for the right reason
- Using tests to drive simple design

## Diagram

**Test Driven Habits.** Visual map for Test Driven Habits: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nTest Driven Habits]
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

### Real-world example: Test-driven habits

In testing & quality, teams use test-driven habits to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build one new booking rule test-first and commit after each red, green and refactor step so the history shows the cycle.

## Common mistakes

- Writing tests after the fact that just mirror the code
- Skipping the refactor step

## Check your understanding

1. What are the three steps of the TDD cycle?
2. Why must a new test fail first?

## Learn more from official sources

- [Testing in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/)
- [The C4 model](https://c4model.com/)

## Explore further

**Words to search for:** test-driven habits, testing & quality, test-driven habits best practices, test-driven habits design patterns, test-driven habits trade-offs, test-driven habits implementation checklist.

**Further reading:**

- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)
- [Architecture Decision Records](https://adr.github.io/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Test the API](../exercises/exercise-testing-and-quality.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/test-driven-habits>
