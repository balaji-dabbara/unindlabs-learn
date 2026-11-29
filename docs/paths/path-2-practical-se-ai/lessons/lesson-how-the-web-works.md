---
contentType: lesson
lessonId: lesson-how-the-web-works
pathId: path-2
moduleId: module-web-and-apis-with-asp-net-core
title: How the web works
objectives:
  - 'DNS, TCP and TLS in a request’s journey'
  - 'Browsers, servers, proxies and caches'
  - Statelessness and how cookies and tokens carry state
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: How the web works

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

_Where this fits: This module begins with how the web works, setting the foundation for everything that follows in web & apis with asp.net core. Focus on understanding the reasoning first, then map each idea to your project work._

Knowing what happens between typing a URL and seeing a page helps you debug slow, broken and insecure web apps.

## Key concepts

- DNS, TCP and TLS in a request’s journey
- Browsers, servers, proxies and caches
- Statelessness and how cookies and tokens carry state

## Diagram

**The journey of one web request.** Before your API code runs, the browser resolves the name, opens a secure connection and may be answered by a cache on the way.

```mermaid
flowchart LR
  browser["Browser"]
  dns["DNS<br/>name to IP address"]
  cdn[["CDN or cache"]]
  server["Web server<br/>ASP.NET Core"]
  db[("Database")]
  browser -->|"look up"| dns
  dns -->|"TLS connection"| cdn
  cdn -->|"cache miss"| server
  server -->|"query"| db
  server -.->|"HTTP response"| browser
  class browser client
  class dns external
  class cdn queue
  class server service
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

### Following a page request to its response

When a student opens an event link, the browser resolves the host name, establishes a TLS-protected connection and sends an HTTP request with cookies and headers. The API returns a status, response headers and JSON; the browser's network panel helps distinguish a DNS/connect delay from a slow server response.

## Try it

Trace one request to your app in the browser’s network tab. Record DNS and connection time, status, headers and caching behaviour.

## Common mistakes

- Assuming HTTP keeps state between requests
- Ignoring caching headers

## Check your understanding

1. What does TLS add to HTTP?
2. How do servers recognise a returning user?

## Learn more from official sources

- [HTTP (MDN Web Docs)](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

## Explore further

**Words to search for:** how the web works, web & apis with asp.net core, how the web works best practices, how the web works design patterns, how the web works trade-offs, how the web works implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/how-the-web-works>
