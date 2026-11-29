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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Entity Framework Core

Module: [Databases](../modules/module-databases.md)

Entity Framework Core maps C# classes to database tables so that you can query with LINQ. It is productive, but you must understand the SQL it generates.

## Key concepts

- DbContext, entities and relationships
- Querying with LINQ, tracking and `AsNoTracking`
- Spotting and fixing N+1 queries with `Include` or projection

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

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/entity-framework-core>
