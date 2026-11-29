---
contentType: lesson
lessonId: lesson-async-and-error-handling
pathId: path-2
moduleId: module-professional-csharp-and-net
title: Async & error handling
objectives:
  - '`async`/`await` and `Task`, and why you should not block with `.Result`'
  - 'Throwing and catching specific exceptions, and when to let them bubble up'
  - Cancellation with `CancellationToken`
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Async & error handling

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

Modern apps wait on files, databases and networks. `async` and `await` keep them responsive, and consistent error handling keeps failures understandable.

## Key concepts

- `async`/`await` and `Task`, and why you should not block with `.Result`
- Throwing and catching specific exceptions, and when to let them bubble up
- Cancellation with `CancellationToken`

## Try it

Load data from a JSON file asynchronously, handle a missing file and invalid JSON with clear messages, and support cancelling the load.

## Common mistakes

- `async void` methods that swallow exceptions
- Catching `Exception` everywhere and hiding real problems

## Check your understanding

1. Why avoid `.Result` on a task?
2. When should you catch an exception and when should you let it bubble?

## Learn more from official sources

- [Asynchronous programming (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/)

Next: the module lab, [Library domain model](../exercises/exercise-professional-csharp-and-net.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/async-and-error-handling>
