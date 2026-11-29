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

**Entity Framework Core.** DbContext, entities and relationships; Querying with LINQ, tracking and `AsNoTracking`

```mermaid
classDiagram
class Book {
  +int Id
  +string Isbn
  +string Title
  +List~Loan~ Loans
}
class Loan {
  +int Id
  +int BookId
  +DateOnly DueOn
  +Book Book
}
class LibraryDbContext {
  +DbSet~Book~ Books
  +DbSet~Loan~ Loans
}
class LINQQuery {
  +Where(predicate)
  +Select(projection)
  +ToListAsync()
}
Book "1" --> "many" Loan
LibraryDbContext ..> LINQQuery : translates
LINQQuery ..> Database : SQL
```

## In the real world

_Real products are simplified here to show the idea._

### Avoiding an N+1 query in the event list

The first version loads 40 events and then issues a separate booking-count query for each event. SQL logging exposes the 41 round trips; projecting the event fields and aggregate into one query returns the view model in a bounded query count without materialising every booking entity.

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
