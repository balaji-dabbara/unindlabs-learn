---
contentType: lesson
lessonId: lesson-test-cases
pathId: path-1
moduleId: module-testing-fundamentals
title: Test cases
objectives:
  - 'Normal, edge and error cases'
  - Each case has steps and an expected result
  - Test cases come from acceptance criteria
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Test cases

Module: [Testing fundamentals](../modules/module-testing-fundamentals.md)

A test case describes an input, the steps and the expected result. Writing them first makes clear what ‘working’ means.

## Key concepts

- Normal, edge and error cases
- Each case has steps and an expected result
- Test cases come from acceptance criteria

## Diagram

**From acceptance criteria to test cases.** Each acceptance criterion produces normal, edge and error test cases, each with steps and an expected result.

```mermaid
flowchart LR
  criterion["Acceptance criterion<br/>a task needs a title"]
  normal["Normal: title Revise SQL<br/>expect 201 Created"]
  edge["Edge: 100-character title<br/>expect 201 Created"]
  error["Error: empty title<br/>expect 400 Bad Request"]
  criterion --> normal
  criterion --> edge
  criterion --> error
  class criterion service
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

### Test cases as a table

Each case has input, steps and an expected result.

```
Case            Input                       Expected
Normal          title "Revise SQL"          201 Created
Edge            title of 100 characters     201 Created
Error           empty title                 400 Bad Request
Error           due date not a date         400 Bad Request
```

## Try it

Write six test cases for creating a task: two normal, two edge and two error cases, in a table.

## Common mistakes

- Only testing the happy path
- Expected results that are vague, such as ‘it works’

## Check your understanding

1. What three parts does a test case have?
2. Where do test cases come from?

## Learn more from official sources

- [Testing in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/)

Next: the module lab, [Test the task tracker](../exercises/exercise-testing-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/test-cases>
