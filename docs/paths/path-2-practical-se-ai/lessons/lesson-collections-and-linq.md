---
contentType: lesson
lessonId: lesson-collections-and-linq
pathId: path-2
moduleId: module-professional-csharp-and-net
title: Collections & LINQ
objectives:
  - '`Where`, `Select`, `OrderBy`, `GroupBy` and `Any`/`All`'
  - 'Deferred execution: queries run when you enumerate them'
  - 'Choosing the right collection: `List<T>`, `Dictionary`, `HashSet`'
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Collections & LINQ

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

_Where this fits: After object-oriented design, this lesson moves to collections & linq so you can apply the previous concept with more depth and better engineering judgment._

LINQ lets you query collections in C# with clear, composable expressions. It replaces many hand-written loops with code that says what you want, not how to get it.

## Key concepts

- `Where`, `Select`, `OrderBy`, `GroupBy` and `Any`/`All`
- Deferred execution: queries run when you enumerate them
- Choosing the right collection: `List<T>`, `Dictionary`, `HashSet`

## Diagram

**Collections And Linq.** Visual map for Collections And Linq: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nCollections And Linq]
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

### Real-world example: Collections & LINQ

In professional c# and .net, teams use collections & linq to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Using a list of loans, write LINQ queries for overdue loans, the five most borrowed books and members with fines over a limit. Write a test for each query.

## Common mistakes

- Enumerating the same query many times and repeating expensive work
- Unreadable chains; split long queries into named steps

## Check your understanding

1. What is deferred execution?
2. When is a `HashSet` better than a `List`?

## Learn more from official sources

- [LINQ (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/linq/)
- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)

## Explore further

**Words to search for:** collections & linq, professional c# and .net, collections & linq best practices, collections & linq design patterns, collections & linq trade-offs, collections & linq implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)

Next: the module lab, [Library domain model](../exercises/exercise-professional-csharp-and-net.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/collections-and-linq>
