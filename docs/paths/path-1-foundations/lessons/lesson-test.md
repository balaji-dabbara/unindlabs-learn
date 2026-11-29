---
contentType: lesson
lessonId: lesson-test
pathId: path-1
moduleId: module-software-engineering-workflow
title: Test
objectives:
  - 'Test the normal case, the edge cases and the error cases'
  - Manual tests are done by people; automated tests are code
  - Tests are proof for reviewers that a change works
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Test

Module: [Software engineering workflow](../modules/module-software-engineering-workflow.md)

_Where this fits: Building something is only half the job; you also have to prove it works. Testing checks the normal cases, the edge cases and the errors before users find them._

Testing checks that software does what it should, including when things go wrong. Finding a bug before release is far cheaper than finding it after.

## Key concepts

- Test the normal case, the edge cases and the error cases
- Manual tests are done by people; automated tests are code
- Tests are proof for reviewers that a change works

## Diagram

**What to test.** Good testing covers the normal case, the edge cases and the error cases, before users find the bugs.

```mermaid
flowchart TB
  feature["Divide two numbers"]
  normal["Normal case<br/>10 ÷ 2 = 5"]
  edge["Edge case<br/>0 ÷ 5 = 0"]
  error["Error case<br/>5 ÷ 0 shows an error"]
  feature --> normal
  feature --> edge
  feature --> error
  class feature service
  class normal data
  class edge queue
  class error external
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

### Testing a bill splitter

For an app like Splitwise, testers check normal splits, odd amounts that do not divide evenly and errors such as zero people.

```
Normal: ₹300 between 3 people -> ₹100 each
Edge:   ₹100 between 3 people -> ₹33.34, ₹33.33, ₹33.33
Error:  ₹100 between 0 people -> show an error
```

## Try it

For a ‘divide two numbers’ program, list one normal, one edge and one error test case with the expected result.

## Common mistakes

- Only testing the happy path
- Testing after release instead of before

## Check your understanding

1. What is an edge case?
2. Why are automated tests useful?

## Learn more from official sources

- [Testing in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/)

## Explore further

**Kinds of tests**

| Kind | What it checks | Speed |
| --- | --- | --- |
| Unit | One function or class on its own | Milliseconds |
| Integration | Parts working together, such as code and a database | Seconds |
| End-to-end | A whole user journey through the real app | Seconds to minutes |
| Manual or exploratory | What a person notices that scripts miss | Minutes to hours |

**Words to search for:** unit test, integration test, end-to-end test, test pyramid, regression, test coverage, test-driven development (TDD).

**Further reading:**

- [The practical test pyramid (Martin Fowler)](https://martinfowler.com/articles/practical-test-pyramid.html)
- [Unit testing best practices for .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/unit-testing-best-practices)
- [pytest: get started](https://docs.pytest.org/en/stable/getting-started.html)

Next: the module lab, [Trace the lifecycle of a feature](../exercises/exercise-software-engineering-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/test>
