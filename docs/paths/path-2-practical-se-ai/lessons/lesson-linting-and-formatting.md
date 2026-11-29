---
contentType: lesson
lessonId: lesson-linting-and-formatting
pathId: path-2
moduleId: module-testing-and-quality
title: Linting & formatting
objectives:
  - '`dotnet format` and `.editorconfig`'
  - Roslyn analysers and treating warnings as errors
  - Running checks locally and in CI
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Linting & formatting

Module: [Testing & quality](../modules/module-testing-and-quality.md)

_Where this fits: After unit & integration tests with xunit, this lesson moves to linting & formatting so you can apply the previous concept with more depth and better engineering judgment._

Linters and formatters catch mistakes and end style debates automatically, so reviews can focus on what matters.

## Key concepts

- `dotnet format` and `.editorconfig`
- Roslyn analysers and treating warnings as errors
- Running checks locally and in CI

## Diagram

**Linting And Formatting.** Visual map for Linting And Formatting: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nLinting And Formatting]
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

### Real-world example: Linting & formatting

In testing & quality, teams use linting & formatting to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Add an `.editorconfig`, turn on analysers, fix every warning and make warnings fail the build.

## Common mistakes

- Suppressing warnings instead of fixing them
- Formatting rules that differ between teammates’ editors

## Check your understanding

1. What does an analyser catch that a compiler does not?
2. Why run the same checks in CI?

## Learn more from official sources

- [Code analysis in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/overview)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** linting & formatting, testing & quality, linting & formatting best practices, linting & formatting design patterns, linting & formatting trade-offs, linting & formatting implementation checklist.

**Further reading:**

- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [Azure Load Testing docs](https://learn.microsoft.com/en-us/azure/load-testing/)

Next: the module lab, [Test the API](../exercises/exercise-testing-and-quality.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/linting-and-formatting>
