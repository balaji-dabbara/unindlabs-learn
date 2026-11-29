---
contentType: project-brief
projectId: project-college-library-database
pathId: path-1
title: College library database
problemStatement: 'A college library tracks books, members and loans in spreadsheets that keep going out of date. Design and build a relational database that keeps this data consistent and answers the librarian’s questions.'
deliverables:
  - 'A SQLite schema script with keys, relationships and constraints'
  - Sample data and a QUERIES.md with the librarian’s questions and answers
  - A Mermaid ER diagram of the model
evaluationCriteria:
  - The schema prevents invalid data such as loans for missing books
  - Queries return correct results for the sample data
  - 'Each fact is stored once, with no duplicated data'
  - The ER diagram matches the schema
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: College library database

Milestone project for [Building software with data](../milestones/milestone-basic-building-with-data.md), reviewed by a mentor before you move on.

## Problem

A college library tracks books, members and loans in spreadsheets that keep going out of date. Design and build a relational database that keeps this data consistent and answers the librarian’s questions.

## Deliverables

- A SQLite schema script with keys, relationships and constraints
- Sample data and a QUERIES.md with the librarian’s questions and answers
- A Mermaid ER diagram of the model

## How it is assessed

- The schema prevents invalid data such as loans for missing books
- Queries return correct results for the sample data
- Each fact is stored once, with no duplicated data
- The ER diagram matches the schema

## Modules that prepare you

- [Relational databases](../modules/module-relational-databases.md), lab [First database](../exercises/exercise-relational-databases.md)
- [Data modelling](../modules/module-data-modelling.md), lab [Model a college library](../exercises/exercise-data-modelling.md)
- [SQL fundamentals](../modules/module-sql-fundamentals.md), lab [Query the library](../exercises/exercise-sql-fundamentals.md)
- [Introduction to APIs](../modules/module-introduction-to-apis.md), lab [Inspect a real API](../exercises/exercise-introduction-to-apis.md)
