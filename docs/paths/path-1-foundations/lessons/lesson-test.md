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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Test

Module: [Software engineering workflow](../modules/module-software-engineering-workflow.md)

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

Next: the module lab, [Trace the lifecycle of a feature](../exercises/exercise-software-engineering-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/test>
