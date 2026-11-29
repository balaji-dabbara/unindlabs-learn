---
contentType: lesson
lessonId: lesson-select
pathId: path-1
moduleId: module-sql-fundamentals
title: SELECT
objectives:
  - Choosing columns and filtering with `WHERE`
  - Sorting with `ORDER BY` and limiting with `LIMIT`
  - Joining tables with `JOIN`
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: SELECT

Module: [SQL fundamentals](../modules/module-sql-fundamentals.md)

_Where this fits: Your data model is designed and built. SQL is how programs talk to it, and the statement you will use most is SELECT, for asking questions._

`SELECT` asks the database a question and returns the matching rows. It is the SQL statement you will write most often.

## Key concepts

- Choosing columns and filtering with `WHERE`
- Sorting with `ORDER BY` and limiting with `LIMIT`
- Joining tables with `JOIN`

## Diagram

**How a SELECT query works.** The database finds the rows that match, keeps the columns you asked for and sorts them.

```mermaid
flowchart LR
  table[("BOOK table<br/>all rows")]
  where["WHERE author = 'Narayan'"]
  cols["SELECT title, year"]
  order["ORDER BY year"]
  result["Result rows"]
  table --> where --> cols --> order --> result
  class table data
  class where,cols,order service
  class result client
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

### Finding overdue loans

A librarian’s question, answered with one query.

```sql
SELECT m.name, b.title, l.due_on
FROM loan l
JOIN member m ON m.id = l.member_id
JOIN book b   ON b.id = l.book_id
WHERE l.returned_on IS NULL
  AND l.due_on < DATE('now')
ORDER BY l.due_on;
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

## Try it

Write queries for all books by one author, every loan with the member’s name, and the five most recent loans.

## Common mistakes

- Forgetting the join condition and getting every combination
- Using `SELECT *` everywhere

## Check your understanding

1. What does `WHERE` do?
2. What does a `JOIN` do?

## Learn more from official sources

- [SELECT (SQLite)](https://www.sqlite.org/lang_select.html)

## Explore further

**Parts of a SELECT, in the order you write them**

| Clause | Does | Example |
| --- | --- | --- |
| `SELECT` | Chooses columns | `SELECT name, marks` |
| `FROM` | Chooses the table | `FROM students` |
| `WHERE` | Filters rows | `WHERE marks >= 40` |
| `GROUP BY` | Groups rows for totals | `GROUP BY course_id` |
| `ORDER BY` | Sorts the result | `ORDER BY marks DESC` |
| `LIMIT` | Returns only the first rows | `LIMIT 10` |

**Words to search for:** WHERE, ORDER BY, LIMIT, aggregate functions, GROUP BY, JOIN, index, query plan.

**Further reading:**

- [SQLBolt: SELECT queries](https://sqlbolt.com/lesson/select_queries_introduction)
- [Querying a table (PostgreSQL tutorial)](https://www.postgresql.org/docs/current/tutorial-select.html)
- [Aggregate functions in SQLite](https://www.sqlite.org/lang_aggfunc.html)

Next: the module lab, [Query the library](../exercises/exercise-sql-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/select>
