---
contentType: lesson
lessonId: lesson-visual-studio-and-vs-code-debugging
pathId: path-2
moduleId: module-developer-tooling
title: Visual Studio & VS Code debugging
objectives:
  - Conditional breakpoints and logpoints
  - 'The call stack, locals and watch windows'
  - Debugging tests and attaching to a running process
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Visual Studio & VS Code debugging

Module: [Developer tooling](../modules/module-developer-tooling.md)

_Where this fits: After terminal & powershell, this lesson moves to visual studio & vs code debugging so you can apply the previous concept with more depth and better engineering judgment._

Professional debugging goes beyond breakpoints: conditional breakpoints, watches and the call stack let you find hard bugs quickly.

## Key concepts

- Conditional breakpoints and logpoints
- The call stack, locals and watch windows
- Debugging tests and attaching to a running process

## Diagram

**Visual Studio And Vs Code Debugging.** Visual map for Visual Studio And Vs Code Debugging: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nVisual Studio And Vs Code Debugging]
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

### Real-world example: Visual Studio & VS Code debugging

In developer tooling, teams use visual studio & vs code debugging to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Debug a failing unit test with a conditional breakpoint that stops only on the failing input. Write the root cause in two sentences.

## Common mistakes

- Adding print statements everywhere instead of using the debugger
- Stopping at the first suspicious line without confirming the cause

## Check your understanding

1. When is a conditional breakpoint useful?
2. What does the call stack tell you?

## Learn more from official sources

- [Visual Studio debugger (Microsoft Learn)](https://learn.microsoft.com/en-us/visualstudio/debugger/)
- [VS Code documentation](https://code.visualstudio.com/docs)

## Explore further

**Words to search for:** visual studio & vs code debugging, developer tooling, visual studio & vs code debugging best practices, visual studio & vs code debugging design patterns, visual studio & vs code debugging trade-offs, visual studio & vs code debugging implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)

Next: the module lab, [Script your setup](../exercises/exercise-developer-tooling.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/visual-studio-and-vs-code-debugging>
