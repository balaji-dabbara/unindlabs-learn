---
contentType: lesson
lessonId: lesson-rows
pathId: path-1
moduleId: module-relational-databases
title: Rows
objectives:
  - A row holds one value for each column
  - Rows are added with `INSERT` and read with `SELECT`
  - Missing values are `NULL`
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Rows

Module: [Relational databases](../modules/module-relational-databases.md)

_Where this fits: A table defines the columns. Each record you store in it is a row, and rows are what your programs add, read and change._

Each row in a table is one record, such as one student. Rows are what you add, read, change and remove.

## Key concepts

- A row holds one value for each column
- Rows are added with `INSERT` and read with `SELECT`
- Missing values are `NULL`

## Diagram

**Rows are records.** Each row is one record with a value for every column. A missing value is NULL.

```mermaid
flowchart TB
  header["STUDENT: id | name | email"]
  r1["1 | Asha | asha@example.com"]
  r2["2 | Ravi | ravi@example.com"]
  r3["3 | Meena | NULL"]
  header --- r1 --- r2 --- r3
  class header service
  class r1,r2 data
  class r3 queue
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

### Adding and reading rows

Each INSERT adds a row; SELECT reads them back.

```sql
INSERT INTO student (name, email) VALUES ('Asha', 'asha@example.com');
INSERT INTO student (name, email) VALUES ('Ravi', NULL);
SELECT * FROM student;
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

## Try it

Insert five students as rows, then select them all and count them.

## Common mistakes

- Storing several values in one column, such as a list of courses
- Treating `NULL` as zero or an empty string

## Check your understanding

1. What is a row?
2. What does `NULL` mean?

## Learn more from official sources

- [INSERT (SQLite)](https://www.sqlite.org/lang_insert.html)

## Explore further

**Rows, columns and cells**

| Term | Also called | Example in a `students` table |
| --- | --- | --- |
| Row | Record | Everything about one student |
| Column | Field or attribute | `name`, `email`, `joined_on` |
| Cell | Value | `asha@example.com` |
| NULL | No value | A student with no phone number yet |

**Words to search for:** record, tuple, NULL, default value, seed data, bulk insert, row count.

**Further reading:**

- [NULL handling in SQLite](https://www.sqlite.org/nulls.html)
- [SQL tutorial: tables and rows (PostgreSQL)](https://www.postgresql.org/docs/current/tutorial-table.html)
- [SQLBolt: interactive SQL lessons](https://sqlbolt.com/)

Next: the module lab, [First database](../exercises/exercise-relational-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/rows>
