---
contentType: lesson
lessonId: lesson-calling-apis-and-handling-errors
pathId: path-2
moduleId: module-react-with-typescript
title: Calling APIs & handling errors
objectives:
  - Fetching data in effects or with a data library
  - 'Loading, empty, error and success states'
  - Showing server validation errors next to the right field
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Calling APIs & handling errors

Module: [React with TypeScript](../modules/module-react-with-typescript.md)

_Where this fits: After components, props & state, this lesson moves to calling apis & handling errors so you can apply the previous concept with more depth and better engineering judgment._

Front ends must handle slow, failed and empty responses gracefully. Users judge your app by how it behaves when things go wrong.

## Key concepts

- Fetching data in effects or with a data library
- Loading, empty, error and success states
- Showing server validation errors next to the right field

## Diagram

**Calling APIs And Handling Errors.** Visual map for Calling APIs And Handling Errors: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nCalling APIs And Handling Errors]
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

### Real-world example: Calling APIs & handling errors

In react with typescript, teams use calling apis & handling errors to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Connect your components to the API with explicit loading, empty and error states. Simulate a slow network and a server error in the browser and check each state.

## Common mistakes

- Showing a blank screen while loading
- Swallowing errors with an empty `catch`

## Check your understanding

1. Which four states should a data view handle?
2. How should a form show a server validation error?

## Learn more from official sources

- [Learn React (react.dev)](https://react.dev/learn)
- [Using the Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

## Explore further

**Words to search for:** calling apis & handling errors, react with typescript, calling apis & handling errors best practices, calling apis & handling errors design patterns, calling apis & handling errors trade-offs, calling apis & handling errors implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

Next: the module lab, [Booking front end](../exercises/exercise-react-with-typescript.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/calling-apis-and-handling-errors>
