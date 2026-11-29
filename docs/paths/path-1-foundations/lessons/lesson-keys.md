---
contentType: lesson
lessonId: lesson-keys
pathId: path-1
moduleId: module-relational-databases
title: Keys
objectives:
  - Primary keys uniquely identify each row
  - Foreign keys point to a primary key in another table
  - Keys stop duplicate and orphaned data
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Keys

Module: [Relational databases](../modules/module-relational-databases.md)

_Where this fits: With many rows in a table, you need a way to point at exactly one. That is what keys do, and they also link tables together._

Keys identify rows. A primary key makes each row unique; a foreign key links a row to a row in another table.

## Key concepts

- Primary keys uniquely identify each row
- Foreign keys point to a primary key in another table
- Keys stop duplicate and orphaned data

## Diagram

**Primary and foreign keys.** The primary key makes each row unique. A foreign key in another table points at it.

```mermaid
erDiagram
  STUDENT ||--o{ ENROLMENT : "has"
  STUDENT {
    int id PK
    string name
  }
  ENROLMENT {
    int id PK
    int student_id FK
    string course_code
  }
```

## In the real world

_Real products are simplified here to show the idea._

### Order numbers

Every order in a shopping app has a unique order number, so support can find exactly that order. That number works like a primary key.

```sql
CREATE TABLE enrolment (
    id          INTEGER PRIMARY KEY,
    student_id  INTEGER NOT NULL REFERENCES student(id),
    course_code TEXT NOT NULL
);
```

**Try it yourself:**

1. Install SQLite: `winget install --id SQLite.SQLite -e` on Windows, or `brew install sqlite` on macOS.
2. Open a practice database: `sqlite3 practice.db`.
3. Paste the statements and press Enter. Run the CREATE TABLE examples from earlier lessons first if a table is missing.

## Try it

Add a primary key to your students table and try inserting two students with the same id. Record the error.

## Common mistakes

- Tables with no primary key
- Using names as keys, which can change or repeat

## Check your understanding

1. What is a primary key for?
2. What does a foreign key link?

## Learn more from official sources

- [Foreign key support (SQLite)](https://www.sqlite.org/foreignkeys.html)

## Explore further

**Kinds of key**

| Key | What it does | Example |
| --- | --- | --- |
| Primary key | Identifies each row uniquely | `students.id` |
| Foreign key | Points to a row in another table | `enrolments.student_id` |
| Unique key | Prevents duplicates in a column | `students.email` |
| Composite key | Uniqueness from two columns together | `(student_id, course_id)` |

**Words to search for:** primary key, foreign key, natural key vs surrogate key, auto-increment, UUID, composite key, index.

**Further reading:**

- [Primary keys and ROWID in SQLite](https://www.sqlite.org/lang_createtable.html#rowid)
- [Constraints: primary and foreign keys (PostgreSQL)](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [Surrogate key (Wikipedia)](https://en.wikipedia.org/wiki/Surrogate_key)

Next: the module lab, [First database](../exercises/exercise-relational-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/keys>
