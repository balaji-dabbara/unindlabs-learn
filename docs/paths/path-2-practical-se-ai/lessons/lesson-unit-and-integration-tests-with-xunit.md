---
contentType: lesson
lessonId: lesson-unit-and-integration-tests-with-xunit
pathId: path-2
moduleId: module-testing-and-quality
title: Unit & integration tests with xUnit
objectives:
  - 'Arrange, act, assert, and one behaviour per test'
  - Integration tests with `WebApplicationFactory` and a real test database
  - Test names that describe behaviour
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Unit & integration tests with xUnit

Module: [Testing & quality](../modules/module-testing-and-quality.md)

_Where this fits: This module begins with unit & integration tests with xunit, setting the foundation for everything that follows in testing & quality. Focus on understanding the reasoning first, then map each idea to your project work._

Unit tests check small pieces of logic quickly; integration tests check that pieces work together. You need both to change code with confidence.

## Key concepts

- Arrange, act, assert, and one behaviour per test
- Integration tests with `WebApplicationFactory` and a real test database
- Test names that describe behaviour

## Diagram

**Unit And Integration Tests With Xunit.** Visual map for Unit And Integration Tests With Xunit: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nUnit And Integration Tests With Xunit]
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

### Real-world example: Unit & integration tests with xUnit

In testing & quality, teams use unit & integration tests with xunit to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Write unit tests for booking rules and integration tests that call the API end to end against a test database.

## Common mistakes

- Tests that depend on each other or on test order
- Mocking so much that the test proves nothing

## Check your understanding

1. What is the difference between a unit and an integration test?
2. Why should tests be independent?

## Learn more from official sources

- [Testing in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/)
- [Integration tests in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests)

## Explore further

**Words to search for:** unit & integration tests with xunit, testing & quality, unit & integration tests with xunit best practices, unit & integration tests with xunit design patterns, unit & integration tests with xunit trade-offs, unit & integration tests with xunit implementation checklist.

**Further reading:**

- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

Next: the module lab, [Test the API](../exercises/exercise-testing-and-quality.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/unit-and-integration-tests-with-xunit>
