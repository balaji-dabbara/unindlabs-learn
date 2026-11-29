---
contentType: lesson
lessonId: lesson-track-c-browser-and-vs-code-extensions
pathId: path-2
moduleId: module-introduction-to-platforms
title: 'Track C: Browser & VS Code extensions'
objectives:
  - 'Browser extension manifests, permissions and content scripts'
  - VS Code extension commands and activation
  - Asking for the fewest permissions you need
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Track C: Browser & VS Code extensions

Module: [Introduction to platforms](../modules/module-introduction-to-platforms.md)

_Where this fits: After track b: ios with swift & swiftui (needs a mac), this lesson moves to track c: browser & vs code extensions so you can apply the previous concept with more depth and better engineering judgment._

Browser and VS Code extensions add features to tools people already use every day. They are small, shippable products.

## Key concepts

- Browser extension manifests, permissions and content scripts
- VS Code extension commands and activation
- Asking for the fewest permissions you need

## Diagram

**Track C Browser And Vs Code Extensions.** Visual map for Track C Browser And Vs Code Extensions: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nTrack C Browser And Vs Code Extensions]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: Track C: Browser & VS Code extensions

In introduction to platforms, teams use track c: browser & vs code extensions to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build either a browser extension or a VS Code extension that calls your API, and package it so a mentor can install it.

## Common mistakes

- Requesting broad permissions such as access to all sites
- Slow activation that delays the host app

## Check your understanding

1. Why keep extension permissions minimal?
2. What triggers a VS Code extension to activate?

## Learn more from official sources

- [Chrome extensions documentation](https://developer.chrome.com/docs/extensions)
- [VS Code extension API](https://code.visualstudio.com/api)

## Explore further

**Words to search for:** track c: browser & vs code extensions, introduction to platforms, track c: browser & vs code extensions best practices, track c: browser & vs code extensions design patterns, track c: browser & vs code extensions trade-offs, track c: browser & vs code extensions implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)
- [Microsoft Entra ID documentation](https://learn.microsoft.com/en-us/entra/identity/)

Next: the module lab, [First build on your track](../exercises/exercise-introduction-to-platforms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/track-c-browser-and-vs-code-extensions>
