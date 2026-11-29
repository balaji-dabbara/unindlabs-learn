---
contentType: lesson
lessonId: lesson-tables-and-records
pathId: path-1
moduleId: module-data-fundamentals
title: Tables and records
objectives:
  - 'Tables, rows and columns, and choosing a data type for each column'
  - Primary keys that uniquely identify each row
  - 'Why databases beat text files: queries, consistency and many users at once'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Tables and records

Module: [Data fundamentals](../modules/module-data-fundamentals.md)

Relational databases store data in tables made of rows (records) and columns (fields). Almost every business application keeps its important data this way.

## Key concepts

- Tables, rows and columns, and choosing a data type for each column
- Primary keys that uniquely identify each row
- Why databases beat text files: queries, consistency and many users at once

## Try it

Create a SQLite table for students with an id, name and email. Insert five rows and select them back, then try inserting two rows with the same id and read the error.

## Common mistakes

- Storing several values in one column, such as a comma-separated list
- Tables with no primary key

## Check your understanding

1. What is a primary key for?
2. Why not store everything in one big spreadsheet-like table?

## Learn more from official sources

- [SQLite SQL language reference](https://www.sqlite.org/lang.html)

Next: the module lab, [Model a college library](../exercises/exercise-data-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/tables-and-records>
