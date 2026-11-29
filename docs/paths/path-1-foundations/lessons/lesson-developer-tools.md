---
contentType: lesson
lessonId: lesson-developer-tools
pathId: path-1
moduleId: module-browser-developer-tools
title: Developer tools
objectives:
  - The Elements panel for HTML and CSS
  - Device mode for testing phone layouts
  - Opening tools with F12 or right-click and Inspect
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Developer tools

Module: [Browser developer tools](../modules/module-browser-developer-tools.md)

Every browser has built-in developer tools for inspecting pages, styles, scripts and requests. They are how web developers see what is really happening.

## Key concepts

- The Elements panel for HTML and CSS
- Device mode for testing phone layouts
- Opening tools with F12 or right-click and Inspect

## Diagram

**What is in browser developer tools.** Developer tools let you inspect and change the live page, see requests, read errors and test phone layouts.

```mermaid
flowchart LR
  devtools["Developer tools<br/>F12"]
  elements["Elements<br/>HTML and CSS"]
  console["Console<br/>errors and JavaScript"]
  network["Network<br/>every request"]
  device["Device mode<br/>phone layouts"]
  devtools --> elements
  devtools --> console
  devtools --> network
  devtools --> device
  class devtools service
  class elements,console,network,device client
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

Inspect an element on your notes page, change its colour live in the Elements panel, then switch to device mode and check the phone layout.

## Common mistakes

- Editing in developer tools and forgetting the change is not saved
- Testing only at one screen size

## Check your understanding

1. How do you open developer tools?
2. What does device mode let you check?

## Learn more from official sources

- [Chrome DevTools](https://developer.chrome.com/docs/devtools)

Next: the module lab, [Debug a web page with developer tools](../exercises/exercise-browser-developer-tools.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/developer-tools>
