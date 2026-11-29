---
contentType: lesson
lessonId: lesson-crud-operations
pathId: path-1
moduleId: module-data-fundamentals
title: CRUD operations
objectives:
  - '`INSERT`, `SELECT`, `UPDATE` and `DELETE`'
  - Always using `WHERE` on `UPDATE` and `DELETE`
  - Parameterised queries to prevent SQL injection
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: CRUD operations

Module: [Data fundamentals](../modules/module-data-fundamentals.md)

Create, read, update and delete (CRUD) are the four basic things an application does with data. Getting them right, including the failure cases, is the core of most back ends.

## Key concepts

- `INSERT`, `SELECT`, `UPDATE` and `DELETE`
- Always using `WHERE` on `UPDATE` and `DELETE`
- Parameterised queries to prevent SQL injection

## Try it

Write a small C# program that adds, lists, updates and deletes notes in SQLite using parameterised commands. Try to delete a note that does not exist and handle it gracefully.

## Common mistakes

- Building SQL by joining strings with user input, which allows SQL injection
- Running `DELETE` without `WHERE` and removing every row

## Check your understanding

1. What is SQL injection and how do parameters prevent it?
2. What should happen when you update a record that does not exist?

## Learn more from official sources

- [SQLite SQL language reference](https://www.sqlite.org/lang.html)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

Next: the module lab, [Model a college library](../exercises/exercise-data-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/crud-operations>
