---
contentType: exercise
exerciseId: exercise-data-fundamentals
pathId: path-1
moduleId: module-data-fundamentals
title: Model a college library
task: Design and query a small relational database for a college library.
acceptanceCriteria:
  - The script runs on an empty database without errors.
  - 'Each query returns the expected rows for your sample data, shown in QUERIES.md.'
  - Foreign keys stop you creating a loan for a book that does not exist.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Model a college library

Module: [Data fundamentals](../modules/module-data-fundamentals.md)

Design and query a small relational database for a college library.

## Tasks

1. Design tables for books, members and loans, with primary and foreign keys.
2. Write the CREATE TABLE script for SQLite and commit it.
3. Insert realistic sample data: at least 10 books, 5 members and 8 loans.
4. Write queries for overdue loans, books never borrowed and loans per member.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The script runs on an empty database without errors.
- Each query returns the expected rows for your sample data, shown in QUERIES.md.
- Foreign keys stop you creating a loan for a book that does not exist.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add an index and explain which query it speeds up and why.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/data-fundamentals>
