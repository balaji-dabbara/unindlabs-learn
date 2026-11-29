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

**Collections And Linq.** `Where`, `Select`, `OrderBy`, `GroupBy` and `Any`/`All`; Deferred execution: queries run when you enumerate them

```mermaid
flowchart LR
books[(Books collection)] -->|Where: overdue| overdue[Overdue loans]
books -->|GroupBy: member| grouped[Loans per member]
grouped -->|Select: total fines| fines[Fine summary]
books -->|OrderByDescending: count| popular[Most borrowed]
subgraph deferred[Deferred query]
  query[Build query]
  enumerate[Enumerate results]
  query --> enumerate
end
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

### Finding events with remaining capacity

A dashboard can query `events.Where(e => e.StartsAt > now && e.AvailableSeats > 0).OrderBy(e => e.StartsAt)` to show upcoming events that can still be booked. Materialise the query once when the results are needed; repeatedly enumerating a deferred query may repeat work.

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
