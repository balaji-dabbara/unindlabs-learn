---
contentType: lesson
lessonId: lesson-http-and-rest
pathId: path-2
moduleId: module-web-and-apis-with-asp-net-core
title: HTTP & REST
objectives:
  - 'Resources, URLs and methods'
  - Status codes and problem details for errors
  - 'Pagination, filtering and versioning'
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: HTTP & REST

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

_Where this fits: After how the web works, this lesson moves to http & rest so you can apply the previous concept with more depth and better engineering judgment._

REST is a common style for designing HTTP APIs around resources. Consistent design makes APIs easy to learn and hard to misuse.

## Key concepts

- Resources, URLs and methods
- Status codes and problem details for errors
- Pagination, filtering and versioning

## Diagram

**Http And Rest.** Resources, URLs and methods; Status codes and problem details for errors

```mermaid
sequenceDiagram
actor Client
participant API
participant Resource
Client->>API: GET /orders/42
API->>Resource: Read order
Resource-->>API: Order representation
API-->>Client: 200 OK plus JSON
Client->>API: POST /orders with representation
API->>Resource: Validate and create
Resource-->>API: Created order
API-->>Client: 201 Created plus Location
Client->>API: Invalid request
API-->>Client: 400 Problem Details
```

## In the real world

_Real products are simplified here to show the idea._

### Choosing resource-oriented booking endpoints

A client reads `GET /events/42`, creates a booking with `POST /events/42/bookings`, and receives `201 Created` with a `Location` for the new resource. If the event has filled since the page loaded, the API returns a documented conflict response rather than pretending the booking succeeded.

## Try it

Design the URLs, methods and status codes for an events and bookings API in a table before writing any code. Review it with a teammate.

## Common mistakes

- Verbs in URLs, such as `/createBooking`
- Inconsistent error formats across endpoints

## Check your understanding

1. What status code should creating a resource return?
2. Why paginate list endpoints?

## Learn more from official sources

- [Create web APIs with ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/web-api/)
- [The C4 model](https://c4model.com/)

## Explore further

**Words to search for:** http & rest, web & apis with asp.net core, http & rest best practices, http & rest design patterns, http & rest trade-offs, http & rest implementation checklist.

**Further reading:**

- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [Architecture Decision Records](https://adr.github.io/)

Next: the module lab, [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/http-and-rest>
