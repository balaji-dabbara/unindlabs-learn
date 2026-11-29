---
contentType: lesson
lessonId: lesson-migrations
pathId: path-2
moduleId: module-databases
title: Migrations
objectives:
  - Creating and applying migrations
  - Reviewing generated migration code before applying it
  - Changing columns without losing data
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Migrations

Module: [Databases](../modules/module-databases.md)

_Where this fits: After entity framework core, this lesson moves to migrations so you can apply the previous concept with more depth and better engineering judgment._

Migrations version your database schema alongside your code, so that every environment can be built and upgraded the same way.

## Key concepts

- Creating and applying migrations
- Reviewing generated migration code before applying it
- Changing columns without losing data

## Diagram

**Migrations.** Visual map for Migrations: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nMigrations]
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

### Real-world example: Migrations

In databases, teams use migrations to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Create a migration that renames a column and keeps its data. Apply it to a database that already has rows and prove nothing was lost.

## Common mistakes

- Editing migrations that have already run elsewhere
- Applying migrations to production by hand

## Check your understanding

1. Why review a generated migration?
2. How do you change a column without losing data?

## Learn more from official sources

- [Migrations overview (Microsoft Learn)](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/)
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** migrations, databases, migrations best practices, migrations design patterns, migrations trade-offs, migrations implementation checklist.

**Further reading:**

- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [Kubernetes documentation](https://kubernetes.io/docs/home/)
- [Martin Fowler](https://martinfowler.com/)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/migrations>
