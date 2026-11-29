---
contentType: lesson
lessonId: lesson-entity-framework-core
pathId: path-2
moduleId: module-databases
title: Entity Framework Core
objectives:
  - 'DbContext, entities and relationships'
  - 'Querying with LINQ, tracking and `AsNoTracking`'
  - Spotting and fixing N+1 queries with `Include` or projection
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Entity Framework Core

Module: [Databases](../modules/module-databases.md)

_Where this fits: After data modelling, this lesson moves to entity framework core so you can apply the previous concept with more depth and better engineering judgment._

Entity Framework Core maps C# classes to database tables so that you can query with LINQ. It is productive, but you must understand the SQL it generates.

## Key concepts

- DbContext, entities and relationships
- Querying with LINQ, tracking and `AsNoTracking`
- Spotting and fixing N+1 queries with `Include` or projection

## Diagram

**Entity Framework Core.** Visual map for Entity Framework Core: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nEntity Framework Core]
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

### Real-world example: Entity Framework Core

In databases, teams use entity framework core to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Implement your data model with EF Core, turn on SQL logging and fix any N+1 query on the main list endpoint.

## Common mistakes

- Loading whole tables into memory
- Lazy loading that hides hundreds of queries

## Check your understanding

1. What is an N+1 query?
2. When should you use `AsNoTracking`?

## Learn more from official sources

- [Entity Framework Core (Microsoft Learn)](https://learn.microsoft.com/en-us/ef/core/)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)

## Explore further

**Words to search for:** entity framework core, databases, entity framework core best practices, entity framework core design patterns, entity framework core trade-offs, entity framework core implementation checklist.

**Further reading:**

- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [Docker Docs](https://docs.docker.com/)
- [Git documentation](https://git-scm.com/doc)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/entity-framework-core>
