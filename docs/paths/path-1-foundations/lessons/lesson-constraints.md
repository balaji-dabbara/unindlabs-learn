---
contentType: lesson
lessonId: lesson-constraints
pathId: path-1
moduleId: module-data-modelling
title: Constraints
objectives:
  - '`NOT NULL`, `UNIQUE`, `CHECK` and foreign keys'
  - Constraints stop bad data at the source
  - Each constraint should reflect a real rule
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Constraints

Module: [Data modelling](../modules/module-data-modelling.md)

_Where this fits: With entities and attributes designed, constraints make the database enforce your rules itself, even when application code has a bug._

Constraints are rules the database enforces, such as ‘every book has a title’. They protect your data even when application code has bugs.

## Key concepts

- `NOT NULL`, `UNIQUE`, `CHECK` and foreign keys
- Constraints stop bad data at the source
- Each constraint should reflect a real rule

## Diagram

**Constraints protect the data.** The database itself rejects rows that break the rules, even if the application has a bug.

```mermaid
flowchart LR
  insert["INSERT a new book"]
  nn{"Title present?<br/>NOT NULL"}
  uq{"ISBN unused?<br/>UNIQUE"}
  ck{"Year sensible?<br/>CHECK"}
  saved[("Saved")]
  rejected["Rejected with an error"]
  insert --> nn -->|"yes"| uq -->|"yes"| ck -->|"yes"| saved
  nn -->|"no"| rejected
  uq -->|"no"| rejected
  ck -->|"no"| rejected
  class insert client
  class saved data
  class rejected external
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

### Constraints in SQL

The database rejects bad rows itself.

```sql
CREATE TABLE loan (
    id          INTEGER PRIMARY KEY,
    book_id     INTEGER NOT NULL REFERENCES book(id),
    borrowed_on TEXT NOT NULL,
    due_on      TEXT NOT NULL,
    CHECK (due_on > borrowed_on)
);
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

## Try it

Add constraints to your library tables, then write three inserts that break them and record each error.

## Common mistakes

- Relying only on application code to keep data valid
- Constraints so strict they block real data

## Check your understanding

1. Name three kinds of constraint.
2. Why enforce rules in the database as well as in code?

## Learn more from official sources

- [CREATE TABLE (SQLite)](https://www.sqlite.org/lang_createtable.html)

## Explore further

**Constraints and what they stop**

| Constraint | Stops | Example |
| --- | --- | --- |
| `NOT NULL` | Missing values | Every student has a name |
| `UNIQUE` | Duplicates | No two students share an email |
| `CHECK` | Values outside a rule | `marks BETWEEN 0 AND 100` |
| `FOREIGN KEY` | Links to rows that do not exist | An enrolment for a deleted course |

**Words to search for:** NOT NULL, UNIQUE, CHECK, DEFAULT, FOREIGN KEY, data integrity, validation in depth.

**Further reading:**

- [Constraints (PostgreSQL)](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [Foreign key support in SQLite](https://www.sqlite.org/foreignkeys.html#fk_enable)
- [Data integrity (Wikipedia)](https://en.wikipedia.org/wiki/Data_integrity)

Next: the module lab, [Model a college library](../exercises/exercise-data-modelling.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/constraints>
