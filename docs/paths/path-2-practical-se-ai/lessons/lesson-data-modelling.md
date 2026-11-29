---
contentType: lesson
lessonId: lesson-data-modelling
pathId: path-2
moduleId: module-databases
title: Data modelling
objectives:
  - Normalisation and when to denormalise
  - 'Constraints: keys, unique, check and not-null'
  - 'Modelling time, status and history'
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data modelling

Module: [Databases](../modules/module-databases.md)

_Where this fits: After sql & azure sql, this lesson moves to data modelling so you can apply the previous concept with more depth and better engineering judgment._

A strong data model reflects the real domain and protects data integrity. It is much harder to change once the app has users.

## Key concepts

- Normalisation and when to denormalise
- Constraints: keys, unique, check and not-null
- Modelling time, status and history

## Diagram

**Data Modelling.** Visual map for Data Modelling: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nData Modelling]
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

### Real-world example: Data modelling

In databases, teams use data modelling to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Model events, bookings and users with all constraints. Write three invalid inserts and show the database rejects each one.

## Common mistakes

- Relying on application code alone to keep data valid
- Storing status as free text

## Check your understanding

1. What does normalisation prevent?
2. Name three kinds of constraint.

## Learn more from official sources

- [SQL tutorial (PostgreSQL documentation)](https://www.postgresql.org/docs/current/tutorial-sql.html)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** data modelling, databases, data modelling best practices, data modelling design patterns, data modelling trade-offs, data modelling implementation checklist.

**Further reading:**

- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)
- [GitHub Docs](https://docs.github.com/)
- [Architecture Decision Records](https://adr.github.io/)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/data-modelling>
