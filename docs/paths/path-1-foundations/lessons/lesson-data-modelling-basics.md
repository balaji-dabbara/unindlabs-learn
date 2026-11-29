---
contentType: lesson
lessonId: lesson-data-modelling-basics
pathId: path-1
moduleId: module-data-fundamentals
title: Data modelling basics
objectives:
  - 'Entities and relationships: one-to-many and many-to-many'
  - Foreign keys that link tables together
  - Avoiding duplicated data so that each fact is stored once
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data modelling basics

Module: [Data fundamentals](../modules/module-data-fundamentals.md)

Data modelling is deciding which tables you need and how they relate. A good model makes features easy to build; a poor one causes bugs for the life of the project.

## Key concepts

- Entities and relationships: one-to-many and many-to-many
- Foreign keys that link tables together
- Avoiding duplicated data so that each fact is stored once

## Try it

Model a college library on paper: books, members and loans. Mark primary and foreign keys and the relationship between each pair of tables, then explain why loans is a separate table.

## Common mistakes

- Copying the same data into many tables, so updates miss some copies
- Designing tables before you know which questions the app must answer

## Check your understanding

1. How do you represent a many-to-many relationship?
2. What is a foreign key?

## Learn more from official sources

- [SQL tutorial (PostgreSQL documentation)](https://www.postgresql.org/docs/current/tutorial-sql.html)

Next: the module lab, [Model a college library](../exercises/exercise-data-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/data-modelling-basics>
