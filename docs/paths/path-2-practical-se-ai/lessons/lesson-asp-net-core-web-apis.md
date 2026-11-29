---
contentType: lesson
lessonId: lesson-asp-net-core-web-apis
pathId: path-2
moduleId: module-web-and-apis-with-asp-net-core
title: ASP.NET Core Web APIs
objectives:
  - 'Controllers or minimal APIs, routing and model binding'
  - Dependency injection and service lifetimes
  - 'Validation, problem details and OpenAPI documentation'
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: ASP.NET Core Web APIs

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

_Where this fits: After http & rest, this lesson moves to asp.net core web apis so you can apply the previous concept with more depth and better engineering judgment._

ASP.NET Core is a fast, production-grade framework for web APIs. Its built-in dependency injection, validation and OpenAPI support help you build APIs properly.

## Key concepts

- Controllers or minimal APIs, routing and model binding
- Dependency injection and service lifetimes
- Validation, problem details and OpenAPI documentation

## Diagram

**Inside an ASP.NET Core request.** A request passes through middleware, is routed to an endpoint, validated, handled by a service and stored through Entity Framework Core. Errors become problem details.

```mermaid
flowchart LR
  client["Client"]
  mw["Middleware<br/>auth, errors, logging"]
  endpoint["Endpoint<br/>routing and validation"]
  svc["Booking service<br/>business rules"]
  ef["EF Core<br/>DbContext"]
  db[("Azure SQL")]
  client -->|"HTTP"| mw
  mw --> endpoint
  endpoint --> svc
  svc --> ef
  ef -->|"SQL"| db
  mw -.->|"JSON or problem details"| client
  class client client
  class mw,endpoint,svc,ef service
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

### Separating an endpoint from booking rules

An ASP.NET Core endpoint binds and validates a booking request, then calls an injected booking service that owns the domain operation. A validation failure becomes a consistent Problem Details response, while OpenAPI describes the successful response and possible errors for client developers.

## Try it

Build the events API you designed with validation, problem details for every error and an OpenAPI document. Check it in the generated API explorer.

## Common mistakes

- Putting database code directly in endpoints
- Returning internal exception details to clients

## Check your understanding

1. What are the three service lifetimes?
2. Why use problem details for errors?

## Learn more from official sources

- [Create web APIs with ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/web-api/)
- [Handle errors in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/error-handling)

## Explore further

**Words to search for:** asp.net core web apis, web & apis with asp.net core, asp.net core web apis best practices, asp.net core web apis design patterns, asp.net core web apis trade-offs, asp.net core web apis implementation checklist.

**Further reading:**

- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)

Next: the module lab, [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/asp-net-core-web-apis>
