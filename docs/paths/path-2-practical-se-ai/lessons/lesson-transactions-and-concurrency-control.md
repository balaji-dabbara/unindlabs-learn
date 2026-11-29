---
contentType: lesson
lessonId: lesson-transactions-and-concurrency-control
pathId: path-2
moduleId: module-databases
title: Transactions & concurrency control
objectives:
  - Atomic transactions and the difference between checking then writing versus one conditional database operation
  - Optimistic concurrency tokens and handling a conflict without silently overwriting another update
  - 'Isolation and retry choices: keep transactions short and retry only safe, bounded operations'
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Transactions & concurrency control

Module: [Databases](../modules/module-databases.md)

_Where this fits: After migrations, the schema can be built consistently. Now protect its invariants when two users change the same event at once; the next API module will expose this booking rule over HTTP._

A database must preserve important rules even when requests arrive together. Transactions, conditional updates and concurrency tokens help protect those rules when application checks race.

## Key concepts

- Atomic transactions and the difference between checking then writing versus one conditional database operation
- Optimistic concurrency tokens and handling a conflict without silently overwriting another update
- Isolation and retry choices: keep transactions short and retry only safe, bounded operations

## Diagram

**Transactions and Concurrency Control.** Two booking requests contend for the last seat; an atomic conditional update preserves the capacity invariant

```mermaid
sequenceDiagram
participant A as Request A
participant B as Request B
participant DB as Booking database
A->>DB: UPDATE event SET seats = seats - 1 WHERE seats > 0
B->>DB: UPDATE event SET seats = seats - 1 WHERE seats > 0
DB-->>A: One row updated and booking committed
DB-->>B: Zero rows updated and conflict returned
Note over A,DB: The database operation makes check and decrement atomic
```

## In the real world

_Real products are simplified here to show the idea._

### One remaining event seat

A booking service reads one available seat for two requests at nearly the same time. A conditional database update that decrements capacity only when it is still above zero lets one request succeed and returns a conflict to the other, instead of creating two bookings for one seat.

## Try it

Write a test that starts two booking requests when one seat remains. Demonstrate the unsafe check-then-write behaviour, then use an atomic update or transaction and assert that exactly one booking succeeds and capacity never becomes negative.

## Common mistakes

- Checking available capacity in application memory and assuming another request cannot change it before the write
- Retrying a non-idempotent booking operation without an idempotency key or checking whether the first attempt committed

## Check your understanding

1. Why can two requests both pass the same availability check before either saves a booking?
2. What should a losing concurrent booking request return, and why should its operation not be retried blindly?

## Learn more from official sources

- [Using transactions (EF Core documentation)](https://learn.microsoft.com/en-us/ef/core/saving/transactions)
- [Handling concurrency conflicts (EF Core documentation)](https://learn.microsoft.com/en-us/ef/core/saving/concurrency)

## Explore further

**Words to search for:** optimistic concurrency, pessimistic concurrency, database transaction isolation levels, atomic conditional update, idempotency keys, EF Core concurrency tokens.

**Further reading:**

- [Transactions in SQL Server (Microsoft Learn)](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/transactions-transact-sql)
- [Concurrency control (Azure SQL documentation)](https://learn.microsoft.com/en-us/azure/azure-sql/database/transaction-locking-and-row-versioning-guide)
- [Idempotent consumer pattern (microservices.io)](https://microservices.io/patterns/communication-style/idempotent-consumer.html)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/transactions-and-concurrency-control>
