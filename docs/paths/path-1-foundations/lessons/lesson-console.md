---
contentType: lesson
lessonId: lesson-console
pathId: path-1
moduleId: module-browser-developer-tools
title: Console
objectives:
  - Reading JavaScript errors and their line numbers
  - Logging values with `console.log`
  - Running JavaScript directly against the page
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Console

Module: [Browser developer tools](../modules/module-browser-developer-tools.md)

_Where this fits: The Network tab shows requests. The Console shows JavaScript errors and lets you run code against the live page._

The browser Console shows JavaScript errors and messages, and lets you run code against the live page.

## Key concepts

- Reading JavaScript errors and their line numbers
- Logging values with `console.log`
- Running JavaScript directly against the page

## Diagram

**Using the Console.** The Console shows JavaScript errors and logged values, and lets you run code against the live page.

```mermaid
flowchart LR
  script["Page script"]
  log["console.log(value)"]
  error["Uncaught error<br/>with line number"]
  consolePanel["Console panel"]
  you(["You run code<br/>against the page"])
  script --> log --> consolePanel
  script --> error --> consolePanel
  you --> consolePanel
  class script client
  class log service
  class error external
  class consolePanel queue
  class you user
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

### Running code against the live page

Type these into the Console on your notes page.

```javascript
document.querySelectorAll("#notes li").length   // how many notes?
console.table([...document.querySelectorAll("#notes li")].map(li => li.textContent))
```

**Try it yourself:**

1. Open your notes page in the browser (it needs the `#notes` list and `#note-form` from the HTML lesson).
2. Open developer tools with F12 and go to the Console tab.
3. Paste the code and press Enter, or add it in a `<script>` tag at the end of the page.

## Try it

Add a deliberate JavaScript error to your page, find it in the Console, fix it, then use the Console to count the notes on the page.

## Common mistakes

- Leaving `console.log` calls everywhere in finished code
- Ignoring red errors in the Console

## Check your understanding

1. What does the Console show?
2. How can you run code against the live page?

## Learn more from official sources

- [Console overview (Chrome DevTools)](https://developer.chrome.com/docs/devtools/console)

## Explore further

**Useful console methods**

| Method | Does |
| --- | --- |
| `console.log(x)` | Prints a value |
| `console.error(x)` | Prints an error in red |
| `console.table(rows)` | Prints an array of objects as a table |
| `console.time("a")` and `console.timeEnd("a")` | Measures how long something takes |

**Words to search for:** console.log, console.error, console.table, uncaught exception, source map, breakpoint in Sources.

**Further reading:**

- [console (MDN Web API reference)](https://developer.mozilla.org/en-US/docs/Web/API/console)
- [Console API reference (Chrome for Developers)](https://developer.chrome.com/docs/devtools/console/api)
- [Debug JavaScript in Chrome DevTools](https://developer.chrome.com/docs/devtools/javascript)

Next: the module lab, [Debug a web page with developer tools](../exercises/exercise-browser-developer-tools.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/console>
