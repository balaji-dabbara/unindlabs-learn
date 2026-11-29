---
contentType: lesson
lessonId: lesson-network-tab
pathId: path-1
moduleId: module-browser-developer-tools
title: Network tab
objectives:
  - 'Each request’s method, URL, status and time'
  - Inspecting request and response headers and bodies
  - Filtering to see only API calls
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Network tab

Module: [Browser developer tools](../modules/module-browser-developer-tools.md)

_Where this fits: Developer tools show the page itself. The Network tab shows its conversations with servers, which matters as soon as the page calls an API._

The Network tab shows every request a page makes, with its status, size and timing. It is the first place to look when data does not appear.

## Key concepts

- Each request’s method, URL, status and time
- Inspecting request and response headers and bodies
- Filtering to see only API calls

## Diagram

**Following a request in the Network tab.** The Network tab records every request the page makes, with its status and timing, so failed calls are easy to spot.

```mermaid
sequenceDiagram
  participant Page
  participant Network as Network tab
  participant API
  Page->>API: GET /api/notes
  API-->>Page: 200 in 120 ms
  Network-->>Network: records method, status, time, body
  Page->>API: POST /api/notes
  API-->>Page: 500 error
  Network-->>Network: shows the failed request in red
```

## In the real world

_Real products are simplified here to show the idea._

### What happens when a page loads

Open the Network tab on a site like Flipkart and reload: you will see dozens of requests for HTML, images, scripts and API calls, each with its status and time. Slow or red requests are the first place to look when something breaks.

## Try it

Load your notes page with the Network tab open, find the API call, and record its status, time and response body.

## Common mistakes

- Looking only at the page and not at the failed request
- Missing requests because the tab was opened too late

## Check your understanding

1. What does the Network tab show for each request?
2. How would you spot a failed API call?

## Learn more from official sources

- [Inspect network activity (Chrome DevTools)](https://developer.chrome.com/docs/devtools/network)

## Explore further

**Reading a request in the Network tab**

| Tab or column | Tells you |
| --- | --- |
| Status | Whether it worked (200) or failed (404, 500) |
| Headers | The URL, method and headers sent and received |
| Payload | What the page sent in the body |
| Response or Preview | What the server sent back |
| Timing | Where the time went |

**Words to search for:** request waterfall, status column, request headers, response preview, throttling, cache, HAR file.

**Further reading:**

- [Inspect network activity (Chrome for Developers)](https://developer.chrome.com/docs/devtools/network/overview)
- [Network Monitor (Firefox DevTools)](https://firefox-source-docs.mozilla.org/devtools-user/network_monitor/)
- [HTTP caching (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

Next: the module lab, [Debug a web page with developer tools](../exercises/exercise-browser-developer-tools.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/network-tab>
