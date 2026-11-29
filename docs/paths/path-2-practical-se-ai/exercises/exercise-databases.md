---
contentType: exercise
exerciseId: exercise-databases
pathId: path-2
moduleId: module-databases
title: Schema and migrations
task: Turn your data model into a database that builds itself and protects its own data.
acceptanceCriteria:
  - The database builds from migrations alone.
  - Constraints reject invalid data.
  - 'The main list endpoint has no N+1 queries, shown in the logs.'
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Schema and migrations

Module: [Databases](../modules/module-databases.md)

Turn your data model into a database that builds itself and protects its own data.

## Tasks

1. Design the schema with keys, constraints and indexes.
2. Implement it with Entity Framework Core and migrations.
3. Seed realistic sample data.
4. Write one query in raw SQL and compare it with the LINQ version.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The database builds from migrations alone.
- Constraints reject invalid data.
- The main list endpoint has no N+1 queries, shown in the logs.

## Estimated time

About 3 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Write a migration that changes a column without losing data.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/databases>
