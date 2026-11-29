---
contentType: lesson
lessonId: lesson-object-oriented-design
pathId: path-2
moduleId: module-professional-csharp-and-net
title: Object-oriented design
objectives:
  - 'Classes, records and interfaces, and when to use each'
  - 'Encapsulation: keeping state private and exposing behaviour'
  - 'Composition over inheritance, and dependency injection for testability'
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Object-oriented design

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

_Where this fits: This module begins with object-oriented design, setting the foundation for everything that follows in professional c# and .net. Focus on understanding the reasoning first, then map each idea to your project work._

Object-oriented design organises code around objects that hold data and behaviour together. Done well, it keeps business rules in one place and makes change safe.

## Key concepts

- Classes, records and interfaces, and when to use each
- Encapsulation: keeping state private and exposing behaviour
- Composition over inheritance, and dependency injection for testability

## Diagram

**Object Oriented Design.** Visual map for Object Oriented Design: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nObject Oriented Design]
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

### Real-world example: Object-oriented design

In professional c# and .net, teams use object-oriented design to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Model a loan in a library: a `Loan` class that enforces its own rules (no return before borrow, fines after the due date). Write the rules as methods, not as code scattered across `Program.cs`.

## Common mistakes

- Classes that are only bags of public properties, with the rules elsewhere
- Deep inheritance trees that are hard to change

## Check your understanding

1. Why prefer composition over inheritance?
2. What does encapsulation protect you from?

## Learn more from official sources

- [Object-oriented programming in C# (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/)
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** object-oriented design, professional c# and .net, object-oriented design best practices, object-oriented design design patterns, object-oriented design trade-offs, object-oriented design implementation checklist.

**Further reading:**

- [Architecture Decision Records](https://adr.github.io/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [GitHub Docs](https://docs.github.com/)

Next: the module lab, [Library domain model](../exercises/exercise-professional-csharp-and-net.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/object-oriented-design>
