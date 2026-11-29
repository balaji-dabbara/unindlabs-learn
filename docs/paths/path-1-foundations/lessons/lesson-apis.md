---
contentType: lesson
lessonId: lesson-apis
pathId: path-1
moduleId: module-types-of-applications
title: APIs
objectives:
  - 'An API application exposes endpoints that return data, often as JSON'
  - Its users are other developers and programs
  - Clear documentation and stable contracts matter more than looks
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: APIs

Module: [Types of applications](../modules/module-types-of-applications.md)

_Where this fits: Web and mobile apps both call backend APIs. Some applications are only an API, with no screen at all, and this lesson looks at that type._

Some applications have no screen at all: they are APIs that other software calls. Weather data, payments and maps are all delivered to other apps through APIs.

## Key concepts

- An API application exposes endpoints that return data, often as JSON
- Its users are other developers and programs
- Clear documentation and stable contracts matter more than looks

## Diagram

**An API application.** An API has no screen. Other apps and developers call its endpoints and get data back, usually as JSON.

```mermaid
flowchart LR
  web["Web app"]
  mobile["Mobile app"]
  partner["Partner company"]
  api["Weather API<br/>GET /forecast"]
  db[("Weather data")]
  web -->|"request"| api
  mobile -->|"request"| api
  partner -->|"request"| api
  api --> db
  class web,mobile client
  class partner external
  class api service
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

### Weather in many apps

Weather widgets on phones, news sites and travel apps often come from the same weather API. The API has no screen; its users are other programs.

### What an API returns

An API endpoint such as `GET /forecast?city=Hyderabad` might return JSON like this, which any app can display in its own way.

```json
{
  "city": "Hyderabad",
  "date": "2026-11-28",
  "maxTempC": 29,
  "rainChance": 0.1
}
```

**Try it yourself:**

1. Save it as `example.json` in VS Code.
2. Right-click and choose Format Document. VS Code underlines any syntax error in red.

## Try it

Find a public API, such as a public holidays API, and read its documentation. Write down one endpoint, what it returns and an example response.

## Common mistakes

- Changing an API in a way that breaks the apps that use it
- Returning unclear errors

## Check your understanding

1. Who are the users of an API application?
2. Why must an API contract stay stable?

## Learn more from official sources

- [Minimal APIs overview (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis)

## Explore further

**Frameworks for building an API**

| Language | Framework | Minimal example style |
| --- | --- | --- |
| C# | ASP.NET Core minimal APIs | `app.MapGet("/orders", ...)` |
| Java | Spring Boot | `@GetMapping("/orders")` on a method |
| Python | FastAPI or Flask | `@app.get("/orders")` on a function |
| JavaScript | Express on Node.js | `app.get("/orders", ...)` |

**Words to search for:** REST API, OpenAPI (Swagger), endpoint, route, request body, authentication, rate limiting, API versioning.

**Further reading:**

- [Tutorial: create a minimal API (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api)
- [OpenAPI specification](https://spec.openapis.org/oas/latest.html)
- [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/)
- [Express: getting started](https://expressjs.com/en/starter/hello-world/)

Next: the module lab, [Classify real software](../exercises/exercise-types-of-applications.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/apis>
