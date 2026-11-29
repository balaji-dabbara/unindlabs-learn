---
contentType: lesson
lessonId: lesson-requests-and-responses
pathId: path-1
moduleId: module-introduction-to-apis
title: Requests and responses
objectives:
  - 'A request has a method, URL, headers and sometimes a body'
  - 'A response has a status code, headers and usually a body'
  - Clients must handle both success and failure responses
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Requests and responses

Module: [Introduction to APIs](../modules/module-introduction-to-apis.md)

_Where this fits: HTTP defines methods and status codes. Each conversation is a request and a response, and this lesson takes both apart._

Every HTTP conversation is a request from a client and a response from a server. Understanding both halves is the key to building and debugging APIs.

## Key concepts

- A request has a method, URL, headers and sometimes a body
- A response has a status code, headers and usually a body
- Clients must handle both success and failure responses

## Diagram

**The parts of a request and a response.** A request carries a method, URL, headers and an optional body. A response carries a status code, headers and a body.

```mermaid
flowchart LR
  subgraph req["Request"]
    m["Method: POST"]
    u["URL: /api/tasks"]
    h["Header: Content-Type"]
    b["Body: JSON task"]
  end
  subgraph res["Response"]
    s["Status: 201 Created"]
    rh["Header: Location"]
    rb["Body: saved task"]
  end
  req -->|"sent to the server"| res
  class m,u,h,b client
  class s,rh,rb data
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

### A POST in a .http file

You can send requests from VS Code and read the response.

```http
POST https://localhost:5001/api/tasks
Content-Type: application/json

{
  "title": "Submit lab report",
  "dueOn": "2026-12-05"
}
```

**Try it yourself:**

1. In VS Code, install the REST Client extension (humao.rest-client).
2. Save the request in a file ending in `.http`, changing the address to your own API if needed.
3. Click “Send Request” above the request to see the response.

### What happens when you search

When you search on Flipkart or Amazon, the app sends a request with your search words and gets back a response listing matching products, which it then displays.

## Try it

Write a `.http` file with a GET and a POST to a public API, run them and label each part of the responses.

## Common mistakes

- Ignoring the status code and reading only the body
- Assuming every request succeeds

## Check your understanding

1. What parts does a request have?
2. Why must a client check the status code?

## Learn more from official sources

- [Use .http files (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/test/http-files)

## Explore further

**Tools to send requests by hand**

| Tool | Where | Good for |
| --- | --- | --- |
| `.http` files | VS Code (REST Client) and Visual Studio | Requests saved next to your code |
| curl | Any terminal | Quick one-off requests and scripts |
| Browser DevTools | Network tab | Seeing what a web page really sends |
| Postman or Bruno | Desktop apps | Collections of requests for a team |

**Words to search for:** request line, headers, body, Content-Type, query string, path parameter, curl, REST Client.

**Further reading:**

- [HTTP messages (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
- [REST Client extension for VS Code](https://marketplace.visualstudio.com/items?itemName=humao.rest-client)
- [curl tutorial](https://curl.se/docs/tutorial.html)

Next: the module lab, [Inspect a real API](../exercises/exercise-introduction-to-apis.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/requests-and-responses>
