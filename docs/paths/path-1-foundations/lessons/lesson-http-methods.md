---
contentType: lesson
lessonId: lesson-http-methods
pathId: path-1
moduleId: module-api-basics
title: HTTP methods
objectives:
  - '`GET`, `POST`, `PUT`, `PATCH` and `DELETE`, and when to use each'
  - 'Status codes: 200, 201, 400, 401, 404 and 500'
  - 'Requests and responses: URL, headers and body'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: HTTP methods

Module: [API basics](../modules/module-api-basics.md)

HTTP is how browsers and apps talk to servers. Each request has a method that says what the client wants to do, and each response has a status code that says what happened.

## Key concepts

- `GET`, `POST`, `PUT`, `PATCH` and `DELETE`, and when to use each
- Status codes: 200, 201, 400, 401, 404 and 500
- Requests and responses: URL, headers and body

## Try it

Open your browser’s developer tools, load any website and inspect three requests. Record the method, URL, status code and one header for each.

## Common mistakes

- Using `GET` for actions that change data
- Returning 200 for every response, even errors

## Check your understanding

1. Which method creates a new resource?
2. What does a 404 status code mean?

## Learn more from official sources

- [HTTP (MDN Web Docs)](https://developer.mozilla.org/en-US/docs/Web/HTTP)

Next: the module lab, [Notes API](../exercises/exercise-api-basics.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/http-methods>
