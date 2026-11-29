---
contentType: module
moduleId: module-databases
pathId: path-2
title: Databases
summary: 'SQL & Azure SQL, Data modelling, Entity Framework Core, Migrations, Transactions & concurrency control. Ends with the lab "Schema and migrations".'
lessonRefs:
  - lesson-sql-and-azure-sql
  - lesson-data-modelling
  - lesson-entity-framework-core
  - lesson-migrations
  - lesson-transactions-and-concurrency-control
exerciseRefs:
  - exercise-databases
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Module: Databases

Part of [Build APIs and data](../milestones/milestone-apis-and-data.md).

Start with relational data because API behaviour depends on sound entities, constraints and queries. You will model the booking domain, understand how EF Core maps it, and protect invariants when updates overlap. The schema and migration lab produces the durable foundation for the API module that follows.


## Lessons

1. [SQL & Azure SQL](../lessons/lesson-sql-and-azure-sql.md)
2. [Data modelling](../lessons/lesson-data-modelling.md)
3. [Entity Framework Core](../lessons/lesson-entity-framework-core.md)
4. [Migrations](../lessons/lesson-migrations.md)
5. [Transactions & concurrency control](../lessons/lesson-transactions-and-concurrency-control.md)

## Module lab

[Schema and migrations](../exercises/exercise-databases.md): Turn your data model into a database that builds itself, protects its data and safely handles simultaneous updates.
