---
contentType: lesson
lessonId: lesson-logs
pathId: path-1
moduleId: module-monitoring-basics
title: Logs
objectives:
  - 'Log levels: information, warning and error'
  - Structured logs with named values
  - 'What not to log: passwords and personal data'
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Logs

Module: [Monitoring basics](../modules/module-monitoring-basics.md)

_Where this fits: Once an app is live, you need to know what it is doing. Logs are the first thing engineers reach for._

Logs are messages your application writes about what it is doing. In production they are often the only way to know what happened.

## Key concepts

- Log levels: information, warning and error
- Structured logs with named values
- What not to log: passwords and personal data

## Diagram

**Logging requests.** Each request writes structured log entries with a level, so you can search what happened later.

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Log as Log output
  Client->>API: POST /tasks
  API->>Log: Information: create task requested
  API->>API: validate and save
  API->>Log: Information: task 12 created in 18 ms
  Client->>API: GET /tasks/99
  API->>Log: Warning: task 99 not found
```

## In the real world

_Real products are simplified here to show the idea._

### Structured logging in .NET

Named values make logs searchable.

```csharp
app.MapPost("/api/tasks", (TaskInput input, ILogger<Program> logger) =>
{
    logger.LogInformation("Creating task {Title}", input.Title);
    // ...
});
```

**Try it yourself:**

1. In a terminal: `dotnet new web -o TryApi`, then `cd TryApi` and `code .`.
2. In `Program.cs`, add `record TaskInput(string Title);` at the end of the file and the endpoint above before `app.Run();`. Watch the terminal for the log line when you call it.
3. Run it with `dotnet run` and open the URL it prints, or call it from a `.http` file.

## Try it

Add logging to each API endpoint in your task tracker, recording the request and the outcome, and read the logs while you use it.

## Common mistakes

- Logging secrets or personal data
- Logging so much that real problems are buried

## Check your understanding

1. What are log levels for?
2. What should never be logged?

## Learn more from official sources

- [Logging in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/extensions/logging)

Next: the module lab, [Make the app observable](../exercises/exercise-monitoring-basics.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/logs>
