---
contentType: lesson
lessonId: lesson-http
pathId: path-1
moduleId: module-introduction-to-apis
title: HTTP
objectives:
  - 'Methods: GET, POST, PUT, PATCH and DELETE'
  - 'Status codes: 200, 201, 400, 404 and 500'
  - 'Headers carry extra information, such as the content type'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: HTTP

Module: [Introduction to APIs](../modules/module-introduction-to-apis.md)

HTTP is how browsers and apps talk to servers. Every request has a method, a URL and headers, and every response has a status code.

## Key concepts

- Methods: GET, POST, PUT, PATCH and DELETE
- Status codes: 200, 201, 400, 404 and 500
- Headers carry extra information, such as the content type

## Diagram

**An HTTP exchange.** The client sends a method and URL; the server answers with a status code, headers and a body.

```mermaid
sequenceDiagram
  participant Client
  participant Server
  Client->>Server: GET /api/tasks/7
  Server-->>Client: 200 OK and the task as JSON
  Client->>Server: GET /api/tasks/999
  Server-->>Client: 404 Not Found
  Client->>Server: POST /api/tasks with an empty title
  Server-->>Client: 400 Bad Request
```

## Try it

Open your browser’s developer tools on any site and record the method, URL, status code and one header for three requests.

## Common mistakes

- Returning 200 for errors
- Using GET for actions that change data

## Check your understanding

1. What does a 404 mean?
2. Which method creates a new resource?

## Learn more from official sources

- [HTTP response status codes (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

Next: the module lab, [Inspect a real API](../exercises/exercise-introduction-to-apis.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/http>
