---
contentType: lesson
lessonId: lesson-building-your-first-endpoint-with-asp-net-core-minimal-apis
pathId: path-1
moduleId: module-api-basics
title: Building your first endpoint with ASP.NET Core minimal APIs
objectives:
  - Creating a project with `dotnet new web` and mapping routes with `MapGet` and `MapPost`
  - Route parameters and request bodies
  - 'Returning results with the right status code using `Results.Ok`, `Results.Created` and `Results.NotFound`'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Building your first endpoint with ASP.NET Core minimal APIs

Module: [API basics](../modules/module-api-basics.md)

ASP.NET Core minimal APIs let you build an HTTP API in a few lines of C#. It is the quickest way to put your logic behind a URL that other programs can call.

## Key concepts

- Creating a project with `dotnet new web` and mapping routes with `MapGet` and `MapPost`
- Route parameters and request bodies
- Returning results with the right status code using `Results.Ok`, `Results.Created` and `Results.NotFound`

## Try it

Build an API with `GET /notes`, `GET /notes/{id}` and `POST /notes`, storing notes in memory. Return 404 for a missing note and 400 for an empty title.

## Common mistakes

- Putting all logic inside the route handler, which becomes hard to test
- Forgetting to validate input

## Check your understanding

1. How do you read a route parameter in a minimal API?
2. Which result should a successful create return?

## Learn more from official sources

- [Minimal APIs overview (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/minimal-apis)

Next: the module lab, [Notes API](../exercises/exercise-api-basics.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/building-your-first-endpoint-with-asp-net-core-minimal-apis>
