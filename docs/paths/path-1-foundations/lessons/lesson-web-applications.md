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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Web applications

Module: [Types of applications](../modules/module-types-of-applications.md)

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

Next: the module lab, [Classify real software](../exercises/exercise-types-of-applications.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/web-applications>
