---
contentType: lesson
lessonId: lesson-migrations
pathId: path-2
moduleId: module-databases
title: Migrations
objectives:
  - Creating and applying migrations
  - Reviewing generated migration code before applying it
  - Changing columns without losing data
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Migrations

Module: [Databases](../modules/module-databases.md)

Migrations version your database schema alongside your code, so that every environment can be built and upgraded the same way.

## Key concepts

- Creating and applying migrations
- Reviewing generated migration code before applying it
- Changing columns without losing data

## Try it

Create a migration that renames a column and keeps its data. Apply it to a database that already has rows and prove nothing was lost.

## Common mistakes

- Editing migrations that have already run elsewhere
- Applying migrations to production by hand

## Check your understanding

1. Why review a generated migration?
2. How do you change a column without losing data?

## Learn more from official sources

- [Migrations overview (Microsoft Learn)](https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/migrations>
