---
contentType: lesson
lessonId: lesson-real-time-with-signalr
pathId: path-2
moduleId: module-web-and-apis-with-asp-net-core
title: Real-time with SignalR
objectives:
  - 'Hubs, clients and groups'
  - When real time is worth it versus polling
  - Handling reconnects and scaling out
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Real-time with SignalR

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

_Where this fits: After asp.net core web apis, this lesson moves to real-time with signalr so you can apply the previous concept with more depth and better engineering judgment._

SignalR pushes updates from the server to clients instantly, for features such as live seat counts, chat and notifications.

## Key concepts

- Hubs, clients and groups
- When real time is worth it versus polling
- Handling reconnects and scaling out

## Diagram

**Live seat counts with SignalR.** When one client books a seat, the API saves it and the SignalR hub pushes the new count to every client watching that event.

```mermaid
flowchart LR
  a["Client A<br/>books a seat"]
  api["Booking API"]
  db[("Database")]
  hub["SignalR hub<br/>event group"]
  b["Client B"]
  c["Client C"]
  a -->|"POST booking"| api
  api -->|"save"| db
  api -->|"seats changed"| hub
  hub -->|"push"| b
  hub -->|"push"| c
  class a,b,c client
  class api,hub service
  class db data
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

### Real-world example: Real-time with SignalR

In web & apis with asp.net core, teams use real-time with signalr to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Add a SignalR hub that pushes the remaining seat count to every client viewing an event whenever a booking is made.

## Common mistakes

- Pushing every change to every client
- Forgetting that clients reconnect and may miss messages

## Check your understanding

1. What is a SignalR group for?
2. When is polling good enough?

## Learn more from official sources

- [Introduction to SignalR (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

## Explore further

**Words to search for:** real-time with signalr, web & apis with asp.net core, real-time with signalr best practices, real-time with signalr design patterns, real-time with signalr trade-offs, real-time with signalr implementation checklist.

**Further reading:**

- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)

Next: the module lab, [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/real-time-with-signalr>
