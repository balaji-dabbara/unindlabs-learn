---
contentType: lesson
lessonId: lesson-sql-and-azure-sql
pathId: path-2
moduleId: module-databases
title: SQL & Azure SQL
objectives:
  - 'Joins, aggregates and subqueries in T-SQL'
  - Indexes and reading a query plan
  - 'Managed databases: backups, scaling and security'
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: SQL & Azure SQL

Module: [Databases](../modules/module-databases.md)

_Where this fits: This module begins with sql & azure sql, setting the foundation for everything that follows in databases. Focus on understanding the reasoning first, then map each idea to your project work._

Azure SQL is a managed SQL Server database in the cloud. Writing good SQL and understanding indexes matters even when an ORM writes most queries for you.

## Key concepts

- Joins, aggregates and subqueries in T-SQL
- Indexes and reading a query plan
- Managed databases: backups, scaling and security

## Diagram

**SQL And Azure SQL.** Visual map for SQL And Azure SQL: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nSQL And Azure SQL]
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

### Real-world example: SQL & Azure SQL

In databases, teams use sql & azure sql to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Write a report query that joins events, bookings and users, then add an index and compare the query plan before and after.

## Common mistakes

- Selecting every column with `SELECT *`
- Adding indexes without measuring

## Check your understanding

1. What does an index trade off?
2. What does a managed database take care of for you?

## Learn more from official sources

- [Azure SQL documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/)
- [Azure AI Search documentation](https://learn.microsoft.com/en-us/azure/search/)

## Explore further

**Words to search for:** sql & azure sql, databases, sql & azure sql best practices, sql & azure sql design patterns, sql & azure sql trade-offs, sql & azure sql implementation checklist.

**Further reading:**

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/sql-and-azure-sql>
