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
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Async & error handling

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

_Where this fits: After collections & linq, this lesson moves to async & error handling so you can apply the previous concept with more depth and better engineering judgment._

Modern apps wait on files, databases and networks. `async` and `await` keep them responsive, and consistent error handling keeps failures understandable.

## Key concepts

- `async`/`await` and `Task`, and why you should not block with `.Result`
- Throwing and catching specific exceptions, and when to let them bubble up
- Cancellation with `CancellationToken`

## Diagram

**Async And Error Handling.** `async`/`await` and `Task`, and why you should not block with `.Result`; Throwing and catching specific exceptions, and when to let them bubble up

```mermaid
sequenceDiagram
actor Caller
participant Service
participant File as JSON file
Caller->>Service: LoadAsync(token)
Service->>File: Read asynchronously
alt valid JSON
  File-->>Service: bytes
  Service-->>Caller: parsed data
else missing or invalid
  File-->>Service: IOException or JsonException
  Service-->>Caller: meaningful failure
end
Caller->>Service: Cancel(token)
Service-->>Caller: OperationCanceledException
```

## In the real world

_Real products are simplified here to show the idea._

### Cancelling a slow event search

When a visitor changes a search filter, the client cancels the previous `SearchEventsAsync` request with a `CancellationToken`. The API passes cancellation to its database call, avoiding wasted work; expected cancellation is not reported as an application failure.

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
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** async & error handling, professional c# and .net, async & error handling best practices, async & error handling design patterns, async & error handling trade-offs, async & error handling implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [Library domain model](../exercises/exercise-professional-csharp-and-net.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/async-and-error-handling>
