---
contentType: lesson
lessonId: lesson-complexity-analysis-big-o
pathId: path-2
moduleId: module-interview-readiness
title: Complexity analysis (Big O)
objectives:
  - 'O(1), O(log n), O(n), O(n log n) and O(n²)'
  - Time and space complexity
  - Spotting nested loops and repeated work
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Complexity analysis (Big O)

Module: [Interview readiness](../modules/module-interview-readiness.md)

_Where this fits: After data structures & algorithms practice, this lesson moves to complexity analysis (big o) so you can apply the previous concept with more depth and better engineering judgment._

Big O notation describes how the time or memory a solution needs grows with input size. It lets you compare solutions before you run them.

## Key concepts

- O(1), O(log n), O(n), O(n log n) and O(n²)
- Time and space complexity
- Spotting nested loops and repeated work

## Diagram

**Complexity Analysis Big O.** Visual map for Complexity Analysis Big O: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nComplexity Analysis Big O]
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

### Real-world example: Complexity analysis (Big O)

In interview readiness, teams use complexity analysis (big o) to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

State the time and space complexity of each of your five practice solutions, then improve one from O(n²) to O(n) or O(n log n).

## Common mistakes

- Ignoring space complexity
- Optimising before the solution is correct

## Check your understanding

1. What is the complexity of a lookup in a hash map?
2. Why does a nested loop over the same input often mean O(n²)?

## Learn more from official sources

- [Big O notation (Wikipedia)](https://en.wikipedia.org/wiki/Big_O_notation)
- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)

## Explore further

**Words to search for:** complexity analysis (big o), interview readiness, complexity analysis (big o) best practices, complexity analysis (big o) design patterns, complexity analysis (big o) trade-offs, complexity analysis (big o) implementation checklist.

**Further reading:**

- [The C4 model](https://c4model.com/)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)

Next: the module lab, [Mock interview loop](../exercises/exercise-interview-readiness.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/complexity-analysis-big-o>
