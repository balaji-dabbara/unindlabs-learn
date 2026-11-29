---
contentType: lesson
lessonId: lesson-components-props-and-state
pathId: path-2
moduleId: module-react-with-typescript
title: 'Components, props & state'
objectives:
  - Function components and props
  - 'State with `useState`, and lifting state up'
  - Rendering lists with keys
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Components, props & state

Module: [React with TypeScript](../modules/module-react-with-typescript.md)

_Where this fits: After typescript essentials, this lesson moves to components, props & state so you can apply the previous concept with more depth and better engineering judgment._

React builds interfaces from components that receive props and manage state. Thinking in components keeps complex screens manageable.

## Key concepts

- Function components and props
- State with `useState`, and lifting state up
- Rendering lists with keys

## Diagram

**Components Props And State.** Visual map for Components Props And State: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nComponents Props And State]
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

### Real-world example: Components, props & state

In react with typescript, teams use components, props & state to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build typed `EventList`, `EventCard` and `BookingForm` components. Lift the selected event into a parent so both list and form use it.

## Common mistakes

- Copying props into state and letting them drift
- Using array indexes as keys for lists that change

## Check your understanding

1. When should state be lifted up?
2. Why do list items need stable keys?

## Learn more from official sources

- [Learn React (react.dev)](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Explore further

**Words to search for:** components, props & state, react with typescript, components, props & state best practices, components, props & state design patterns, components, props & state trade-offs, components, props & state implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [Azure AI Search documentation](https://learn.microsoft.com/en-us/azure/search/)
- [Azure Kubernetes Service docs](https://learn.microsoft.com/en-us/azure/aks/)

Next: the module lab, [Booking front end](../exercises/exercise-react-with-typescript.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/components-props-and-state>
