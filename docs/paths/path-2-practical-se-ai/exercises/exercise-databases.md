---
contentType: exercise
exerciseId: exercise-databases
pathId: path-2
moduleId: module-databases
title: Schema and migrations
task: 'Turn your data model into a database that builds itself, protects its data and safely handles simultaneous updates.'
acceptanceCriteria:
  - The database builds from migrations alone and constraints reject invalid data.
  - 'The main list query has no N+1 queries, demonstrated with SQL logs.'
  - A concurrent booking test proves capacity is never exceeded and losing requests receive a clear conflict response.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Schema and migrations

Module: [Databases](../modules/module-databases.md)

Turn your data model into a database that builds itself, protects its data and safely handles simultaneous updates.

## Tasks

1. Design the schema with keys, constraints and indexes.
2. Implement it with Entity Framework Core and migrations.
3. Seed realistic sample data and compare one raw SQL query with its LINQ version.
4. Use a transaction or atomic database operation to prevent concurrent bookings from exceeding available capacity; write a test that reproduces the race.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The database builds from migrations alone and constraints reject invalid data.
- The main list query has no N+1 queries, demonstrated with SQL logs.
- A concurrent booking test proves capacity is never exceeded and losing requests receive a clear conflict response.

## Estimated time

About 3 h 30 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Write a migration that changes a column without losing data and document its deployment order.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/databases>
