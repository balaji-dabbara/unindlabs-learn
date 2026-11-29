---
contentType: lesson
lessonId: lesson-calling-your-api-from-the-browser
pathId: path-1
moduleId: module-front-end-essentials
title: Calling your API from the browser
objectives:
  - '`fetch` with `async` and `await`, and reading JSON responses'
  - 'Showing loading, empty and error states'
  - Cross-origin requests (CORS) and why the browser blocks some calls
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Calling your API from the browser

Module: [Front-end essentials](../modules/module-front-end-essentials.md)

The browser calls your API with `fetch` and shows the result. Handling loading and errors well is what makes an app feel reliable.

## Key concepts

- `fetch` with `async` and `await`, and reading JSON responses
- Showing loading, empty and error states
- Cross-origin requests (CORS) and why the browser blocks some calls

## Diagram

**A fetch call and its states.** The page shows a loading state while it waits, then either renders the data or shows a clear error. Each state needs its own UI.

```mermaid
flowchart LR
  page["Notes page"]
  loading[["Loading state"]]
  api["Notes API"]
  ok[("Show notes<br/>response.ok")]
  error["Show error<br/>network or 4xx/5xx"]
  page -->|"fetch()"| loading
  loading -->|"GET /notes"| api
  api -->|"200"| ok
  api -->|"failure"| error
  class page client
  class loading queue
  class api service
  class ok data
  class error external
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## Try it

Connect your page to your Notes API: load notes on start, add a note with a form, and show a clear message if the API is down. Stop the API and check the message appears.

## Common mistakes

- Not checking `response.ok`, so errors look like success
- Leaving the user staring at a blank page while data loads

## Check your understanding

1. Why check `response.ok`?
2. What is CORS for?

## Learn more from official sources

- [Using the Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

Next: the module lab, [Notes web page](../exercises/exercise-front-end-essentials.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/calling-your-api-from-the-browser>
