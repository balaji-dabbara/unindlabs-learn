---
contentType: lesson
lessonId: lesson-delete
pathId: path-1
moduleId: module-sql-fundamentals
title: DELETE
objectives:
  - Removing rows with `DELETE ... WHERE`
  - Foreign keys can block or cascade deletes
  - 'Soft deletes: marking rows inactive instead of removing them'
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: DELETE

Module: [SQL fundamentals](../modules/module-sql-fundamentals.md)

_Where this fits: The last change you can make is removing data. DELETE does that, and this lesson shows why professionals often avoid deleting at all._

`DELETE` removes rows. Because deleted data is hard to get back, professionals delete carefully, or mark rows as inactive instead.

## Key concepts

- Removing rows with `DELETE ... WHERE`
- Foreign keys can block or cascade deletes
- Soft deletes: marking rows inactive instead of removing them

## Diagram

**Deleting safely.** A foreign key can block deleting a member who still has loans. A soft delete marks the row inactive instead.

```mermaid
flowchart TB
  req["Delete member 3"]
  loans{"Member has loans?"}
  blocked["Blocked by<br/>foreign key"]
  soft["Soft delete:<br/>SET active = 0"]
  hard[("DELETE row")]
  req --> loans
  loans -->|"yes"| blocked --> soft
  loans -->|"no"| hard
  class req client
  class blocked external
  class soft service
  class hard data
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

### A soft delete

Many apps never truly delete accounts at once; they mark them inactive so that history and audits still work.

```sql
-- Soft delete: keep the row, hide it from the app
UPDATE member SET active = 0 WHERE id = 3;

-- Hard delete: remove the row for good
DELETE FROM member WHERE id = 3;
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

## Try it

Try to delete a member who still has loans, record what happens, then design a soft delete instead.

## Common mistakes

- `DELETE` without `WHERE`
- Deleting rows that other tables still point to

## Check your understanding

1. What is a soft delete?
2. How can a foreign key affect a delete?

## Learn more from official sources

- [DELETE (SQLite)](https://www.sqlite.org/lang_delete.html)

## Explore further

**Ways to remove data**

| Approach | What happens | Use when |
| --- | --- | --- |
| `DELETE … WHERE` | Rows are gone for good | The data truly should not exist |
| Soft delete | Set `deleted_at`; hide the row in queries | You may need to restore or audit it |
| `ON DELETE CASCADE` | Child rows are deleted too | Children make no sense without the parent |
| Archive | Move old rows to another table | Keep history without slowing queries |

**Words to search for:** DELETE … WHERE, soft delete, cascade, TRUNCATE, backup and restore, data retention.

**Further reading:**

- [Deletions (PostgreSQL tutorial)](https://www.postgresql.org/docs/current/tutorial-delete.html)
- [ON DELETE actions for foreign keys in SQLite](https://www.sqlite.org/foreignkeys.html#fk_actions)
- [Soft delete in EF Core with query filters (Microsoft Learn)](https://learn.microsoft.com/en-us/ef/core/querying/filters)

Next: the module lab, [Query the library](../exercises/exercise-sql-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/delete>
