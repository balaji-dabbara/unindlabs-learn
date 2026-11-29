---
contentType: lesson
lessonId: lesson-data-modelling
pathId: path-2
moduleId: module-databases
title: Data modelling
objectives:
  - Normalisation and when to denormalise
  - 'Constraints: keys, unique, check and not-null'
  - 'Modelling time, status and history'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data modelling

Module: [Databases](../modules/module-databases.md)

A strong data model reflects the real domain and protects data integrity. It is much harder to change once the app has users.

## Key concepts

- Normalisation and when to denormalise
- Constraints: keys, unique, check and not-null
- Modelling time, status and history

## Try it

Model events, bookings and users with all constraints. Write three invalid inserts and show the database rejects each one.

## Common mistakes

- Relying on application code alone to keep data valid
- Storing status as free text

## Check your understanding

1. What does normalisation prevent?
2. Name three kinds of constraint.

## Learn more from official sources

- [SQL tutorial (PostgreSQL documentation)](https://www.postgresql.org/docs/current/tutorial-sql.html)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/data-modelling>
