---
contentType: lesson
lessonId: lesson-data-structures-and-problem-solving
pathId: path-2
moduleId: module-professional-csharp-and-net
title: Data structures & problem solving
objectives:
  - 'Arrays, lists, stacks, queues, hash maps and trees'
  - 'Breaking a problem down: examples, edge cases, a plan, then code'
  - Thinking about how the work grows as the input grows
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data structures & problem solving

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

_Where this fits: After async & error handling, this lesson moves to data structures & problem solving so you can apply the previous concept with more depth and better engineering judgment._

Choosing the right data structure often turns a slow, complex solution into a fast, simple one. Problem solving is a skill you build with deliberate practice.

## Key concepts

- Arrays, lists, stacks, queues, hash maps and trees
- Breaking a problem down: examples, edge cases, a plan, then code
- Thinking about how the work grows as the input grows

## Diagram

**Data Structures And Problem Solving.** Arrays, lists, stacks, queues, hash maps and trees; Breaking a problem down: examples, edge cases, a plan, then code

```mermaid
flowchart LR
input[Input values] --> choose{What operation?}
choose -->|membership check| set[HashSet: expected constant-time lookup]
choose -->|key lookup| map[Dictionary: key to value]
choose -->|last in, first out| stack[Stack]
choose -->|first in, first out| queue[Queue]
choose -->|ordered indexed access| list[List or array]
set --> result[Result]
map --> result
stack --> result
queue --> result
list --> result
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

### Finding duplicate event registrations

To detect duplicate attendee IDs in a large import, add each ID to a `HashSet<int>` and flag one when `Add` returns false. This uses expected constant-time membership checks rather than comparing every pair of rows.

## Try it

Solve three problems: detect duplicates in a list, check balanced brackets with a stack, and find the shortest queue at a set of counters. State the data structure you chose and why.

## Common mistakes

- Coding before writing down examples and edge cases
- Nested loops over large inputs when a hash map would do

## Check your understanding

1. Which data structure suits ‘last in, first out’?
2. Why write examples before code?

## Learn more from official sources

- [Collections in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/standard/collections/)
- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)

## Explore further

**Words to search for:** data structures & problem solving, professional c# and .net, data structures & problem solving best practices, data structures & problem solving design patterns, data structures & problem solving trade-offs, data structures & problem solving implementation checklist.

**Further reading:**

- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [React documentation](https://react.dev/)
- [SRE Book](https://sre.google/sre-book/table-of-contents/)

Next: the module lab, [Library domain model](../exercises/exercise-professional-csharp-and-net.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/data-structures-and-problem-solving>
