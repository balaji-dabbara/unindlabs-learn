---
contentType: lesson
lessonId: lesson-sql-basics
pathId: path-1
moduleId: module-data-fundamentals
title: SQL basics
objectives:
  - '`SELECT` with `WHERE`, `ORDER BY` and `LIMIT`'
  - Joining tables with `JOIN` on a key
  - Grouping and counting with `GROUP BY` and `COUNT`
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: SQL basics

Module: [Data fundamentals](../modules/module-data-fundamentals.md)

SQL is the language for asking questions of relational databases. A few core statements cover most of what applications need.

## Key concepts

- `SELECT` with `WHERE`, `ORDER BY` and `LIMIT`
- Joining tables with `JOIN` on a key
- Grouping and counting with `GROUP BY` and `COUNT`

## Try it

On your library database, write queries for: all books by one author, every loan with the member’s name, and the number of loans per member. Check each result by hand against your sample data.

## Common mistakes

- Forgetting the join condition and getting every combination of rows
- Testing queries only on data where they happen to work

## Check your understanding

1. What does a `JOIN` do?
2. How would you count rows per group?

## Learn more from official sources

- [SQLite SQL language reference](https://www.sqlite.org/lang.html)
- [SQL tutorial (PostgreSQL documentation)](https://www.postgresql.org/docs/current/tutorial-sql.html)

Next: the module lab, [Model a college library](../exercises/exercise-data-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/sql-basics>
