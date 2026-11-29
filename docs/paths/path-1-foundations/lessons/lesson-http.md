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
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: HTTP

Module: [Introduction to APIs](../modules/module-introduction-to-apis.md)

_Where this fits: Your database is ready to be shared. Programs share data through APIs, which mostly speak HTTP, so this lesson looks at how HTTP works._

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

## In the real world

_Real products are simplified here to show the idea._

### A request and its response

This is the text a browser and a server actually exchange.

```http
GET /api/tasks/7 HTTP/1.1
Host: tasks.example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 7, "title": "Revise SQL", "done": false }
```

**Try it yourself:**

1. This shows the raw text of a request and its response, so there is nothing to run.
2. To see real ones, open developer tools (F12), go to the Network tab, reload any page and click a request.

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

## Explore further

**Status code families**

| Range | Meaning | Common codes |
| --- | --- | --- |
| 1xx | Informational | 101 Switching Protocols |
| 2xx | Success | 200 OK, 201 Created, 204 No Content |
| 3xx | Redirect | 301 Moved Permanently, 304 Not Modified |
| 4xx | Client error | 400 Bad Request, 401 Unauthorized, 404 Not Found |
| 5xx | Server error | 500 Internal Server Error, 503 Service Unavailable |

**Words to search for:** HTTP method, status code, header, HTTPS and TLS, stateless, cookie, HTTP/2, CORS.

**Further reading:**

- [An overview of HTTP (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- [HTTP request methods (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- [HTTP Cats: status codes explained with cats](https://http.cat/)

Next: the module lab, [Inspect a real API](../exercises/exercise-introduction-to-apis.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/http>
