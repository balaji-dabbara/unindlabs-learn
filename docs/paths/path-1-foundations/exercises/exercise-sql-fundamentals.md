---
contentType: exercise
exerciseId: exercise-sql-fundamentals
pathId: path-1
moduleId: module-sql-fundamentals
title: Query the library
task: Use SQL to answer real questions about the library and change its data safely.
acceptanceCriteria:
  - 'Each query returns the expected rows, shown in QUERIES.md.'
  - Every UPDATE and DELETE has a WHERE clause.
  - The CRUD mapping is complete and correct.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Query the library

Module: [SQL fundamentals](../modules/module-sql-fundamentals.md)

Use SQL to answer real questions about the library and change its data safely.

## Tasks

1. Insert realistic sample data: at least 10 books, 5 members and 8 loans.
2. Write SELECT queries for overdue loans, books never borrowed and loans per member.
3. Write an UPDATE that returns a book and a DELETE that removes a cancelled member.
4. Map each statement to the CRUD operation it performs.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Each query returns the expected rows, shown in QUERIES.md.
- Every UPDATE and DELETE has a WHERE clause.
- The CRUD mapping is complete and correct.

## Estimated time

About 2 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add an index and explain which query it speeds up.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/sql-fundamentals>
