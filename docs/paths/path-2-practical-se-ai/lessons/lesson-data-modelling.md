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

**Data Modelling.** Normalisation and when to denormalise; Constraints: keys, unique, check and not-null

```mermaid
erDiagram
MEMBER ||--o{ LOAN : borrows
BOOK ||--o{ LOAN : appears_in
BOOK ||--|{ BOOK_COPY : has
MEMBER {
  int member_id PK
  string email UK
}
BOOK {
  int book_id PK
  string isbn UK
  string title
}
BOOK_COPY {
  int copy_id PK
  int book_id FK
  string status
}
LOAN {
  int loan_id PK
  int member_id FK
  int copy_id FK
  date borrowed_on
  date due_on
  date returned_on
}
```

## In the real world

_Real products are simplified here to show the idea._

### Modelling bookings without duplicated event details

A booking stores an `EventId` foreign key instead of copying the event title and venue into every row. Unique constraints prevent duplicate attendee/event pairs, a check constraint rejects negative capacity, and status is stored as a constrained value rather than arbitrary text.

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
