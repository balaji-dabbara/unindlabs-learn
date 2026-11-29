---
contentType: lesson
lessonId: lesson-web-applications
pathId: path-1
moduleId: module-types-of-applications
title: Web applications
objectives:
  - 'The browser downloads HTML, CSS and JavaScript from a server'
  - The page calls APIs on the backend for data
  - Updates reach every user the next time they load the page
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Web applications

Module: [Types of applications](../modules/module-types-of-applications.md)

_Where this fits: Console apps talk to one person through a terminal. Web applications reach anyone with a browser, using the frontend, backend and database layers you met earlier._

Web applications run in a browser and are delivered from a server, so users need nothing installed. They reach the most people on the most devices.

## Key concepts

- The browser downloads HTML, CSS and JavaScript from a server
- The page calls APIs on the backend for data
- Updates reach every user the next time they load the page

## Diagram

**How a web application reaches the browser.** The browser downloads HTML, CSS and JavaScript from a web server, then the page calls an API for data.

```mermaid
sequenceDiagram
  participant Browser
  participant Web as Web server
  participant API
  Browser->>Web: GET /
  Web-->>Browser: HTML, CSS, JavaScript
  Browser->>API: GET /api/events
  API-->>Browser: JSON data
  Browser->>Browser: shows the page
```

## In the real world

_Real products are simplified here to show the idea._

### Gmail, IRCTC and Canva

You use these in a browser with nothing to install. When IRCTC changes its booking page, every user sees the new version the next time they load it.

### The smallest web page

A browser turns HTML like this into a page. Real web apps add CSS for style and JavaScript for behaviour.

```html
<!doctype html>
<html lang="en">
  <body>
    <h1>Campus events</h1>
    <p>Welcome! Events load here.</p>
  </body>
</html>
```

**Try it yourself:**

1. Save the code as `index.html` in a new folder.
2. Open the file in your browser (double-click it, or drag it into a browser window).

## Try it

Open a website you use, view its page source and find one HTML element, one stylesheet and one script.

## Common mistakes

- Forgetting users have different browsers and screen sizes
- Trusting data that comes from the browser

## Check your understanding

1. What three things does a browser download to show a web app?
2. Why are web apps easy to update?

## Learn more from official sources

- [Learn web development (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development)

## Explore further

**Popular technologies for building web applications**

| Layer | Options | Notes |
| --- | --- | --- |
| Page structure and style | HTML and CSS | The same in every web app |
| Front-end framework | React, Angular, Vue, Blazor | Build interactive pages from components |
| Back-end framework | ASP.NET Core (C#), Spring Boot (Java), Django or FastAPI (Python), Express (Node.js) | Handle requests, business rules and data |
| Database | PostgreSQL, SQL Server, MySQL, MongoDB | Relational databases suit most business data |
| Hosting | Azure App Service, AWS, Google Cloud Run, Cloudflare, Vercel | Where the app runs on the internet |

**Words to search for:** browser, URL, HTTP request, server-side rendering (SSR), single-page application (SPA), progressive web app (PWA), web framework, hosting.

**Further reading:**

- [How the web works (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [ASP.NET Core overview (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/overview)
- [What are progressive web apps? (web.dev)](https://web.dev/explore/progressive-web-apps)
- [Server-side website programming (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side)

Next: the module lab, [Classify real software](../exercises/exercise-types-of-applications.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/web-applications>
