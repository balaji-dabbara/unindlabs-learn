---
contentType: project-brief
projectId: project-task-tracker-api-with-sqlite
pathId: path-1
title: Task tracker API with SQLite
problemStatement: 'A study group needs a shared list of tasks with owners and due dates. Build an HTTP API with ASP.NET Core minimal APIs that stores tasks in SQLite so that other apps can create, read, update and delete them.'
deliverables:
  - 'A minimal API with CRUD endpoints for tasks, backed by SQLite'
  - 'A `.http` file that calls every endpoint, including failure cases'
  - 'A README with the endpoints, example requests and how to run the API'
evaluationCriteria:
  - Every endpoint returns the right status code for success and failure
  - All database queries are parameterised
  - Data survives an API restart
  - Another learner can run the API from the README alone
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Task tracker API with SQLite

Milestone project for [Building software with data](../milestones/milestone-basic-building-with-data.md), reviewed by a mentor before you move on.

## Problem

A study group needs a shared list of tasks with owners and due dates. Build an HTTP API with ASP.NET Core minimal APIs that stores tasks in SQLite so that other apps can create, read, update and delete them.

## Deliverables

- A minimal API with CRUD endpoints for tasks, backed by SQLite
- A `.http` file that calls every endpoint, including failure cases
- A README with the endpoints, example requests and how to run the API

## How it is assessed

- Every endpoint returns the right status code for success and failure
- All database queries are parameterised
- Data survives an API restart
- Another learner can run the API from the README alone

## Modules that prepare you

- [Relational databases](../modules/module-relational-databases.md), lab [First database](../exercises/exercise-relational-databases.md)
- [Data modelling](../modules/module-data-modelling.md), lab [Model a college library](../exercises/exercise-data-modelling.md)
- [SQL fundamentals](../modules/module-sql-fundamentals.md), lab [Query the library](../exercises/exercise-sql-fundamentals.md)
- [Introduction to APIs](../modules/module-introduction-to-apis.md), lab [Inspect a real API](../exercises/exercise-introduction-to-apis.md)
