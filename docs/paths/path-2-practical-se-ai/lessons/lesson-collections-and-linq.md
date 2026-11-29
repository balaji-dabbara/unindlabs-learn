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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Collections & LINQ

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

LINQ lets you query collections in C# with clear, composable expressions. It replaces many hand-written loops with code that says what you want, not how to get it.

## Key concepts

- `Where`, `Select`, `OrderBy`, `GroupBy` and `Any`/`All`
- Deferred execution: queries run when you enumerate them
- Choosing the right collection: `List<T>`, `Dictionary`, `HashSet`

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

Next: the module lab, [Library domain model](../exercises/exercise-professional-csharp-and-net.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/collections-and-linq>
