---
contentType: lesson
lessonId: lesson-update
pathId: path-1
moduleId: module-sql-fundamentals
title: UPDATE
objectives:
  - Changing one or more columns with `SET`
  - Limiting changes with `WHERE`
  - Checking how many rows changed
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: UPDATE

Module: [SQL fundamentals](../modules/module-sql-fundamentals.md)

_Where this fits: Data changes over time: a book is returned, a task is completed. UPDATE changes existing rows, and getting its WHERE clause right matters._

`UPDATE` changes existing rows, such as marking a book as returned. Getting the `WHERE` clause right is critical.

## Key concepts

- Changing one or more columns with `SET`
- Limiting changes with `WHERE`
- Checking how many rows changed

## Diagram

**Updating exactly one row.** The WHERE clause decides which rows change. Leave it out and every row changes.

```mermaid
flowchart LR
  stmt["UPDATE loan<br/>SET returned_on = today"]
  where{"WHERE id = 7?"}
  one[("1 row changed")]
  all["No WHERE:<br/>every row changed!"]
  stmt --> where
  where -->|"with WHERE"| one
  where -->|"forgot WHERE"| all
  class stmt service
  class one data
  class all external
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

### Returning a book

The WHERE clause limits the change to exactly one loan.

```sql
UPDATE loan
SET returned_on = DATE('now')
WHERE id = 7;
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

## Try it

Mark one loan as returned with an UPDATE, then check that only that row changed.

## Common mistakes

- Forgetting `WHERE` and updating every row
- Updating by name when names can repeat

## Check your understanding

1. What happens if you leave out `WHERE`?
2. How do you check how many rows changed?

## Learn more from official sources

- [UPDATE (SQLite)](https://www.sqlite.org/lang_update.html)

## Explore further

**Updating safely**

| Habit | Why |
| --- | --- |
| Run the `WHERE` as a `SELECT` first | See exactly which rows will change |
| Check the number of affected rows | 0 or 1000 when you expected 1 means a bug |
| Wrap related changes in a transaction | All succeed or none do |
| Keep an `updated_at` column | Know when a row last changed |

**Words to search for:** UPDATE … SET … WHERE, affected rows, transaction, rollback, optimistic concurrency, audit column (updated_at).

**Further reading:**

- [Updates (PostgreSQL tutorial)](https://www.postgresql.org/docs/current/tutorial-update.html)
- [Transactions in SQLite](https://www.sqlite.org/lang_transaction.html)
- [Optimistic concurrency (Wikipedia)](https://en.wikipedia.org/wiki/Optimistic_concurrency_control)

Next: the module lab, [Query the library](../exercises/exercise-sql-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/update>
