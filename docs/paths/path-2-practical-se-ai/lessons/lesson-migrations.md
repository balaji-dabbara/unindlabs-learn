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

**Migrations.** Creating and applying migrations; Reviewing generated migration code before applying it

```mermaid
stateDiagram-v2
[*] --> ModelChanged
ModelChanged --> MigrationCreated: add migration
MigrationCreated --> Reviewed: inspect generated SQL
Reviewed --> Applied: update database
Applied --> Verified: run app and tests
Reviewed --> Rejected: unsafe or data-losing change
Rejected --> ModelChanged: revise migration
Verified --> [*]
```

## In the real world

_Real products are simplified here to show the idea._

### Adding a required venue field safely

An existing `Events` table has rows when a required `Venue` column is introduced. The migration first adds it as nullable, deploys code that writes the value, backfills existing rows, and only then adds the not-null constraint; the generated SQL is reviewed before applying it.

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
