---
contentType: project-brief
projectId: project-task-tracker-api
pathId: path-1
title: Task-tracker API
problemStatement: 'A study group needs a shared list of tasks with owners and due dates. Build an HTTP API that stores tasks in a relational database so that other apps can create, read, update and delete them.'
deliverables:
  - 'An ASP.NET Core minimal API with CRUD endpoints for tasks, backed by SQLite'
  - The database schema script and sample data
  - 'A `.http` file that exercises every endpoint, including failure cases'
evaluationCriteria:
  - Every endpoint returns the right status code for success and failure
  - Data is stored in a well-designed table with keys and constraints
  - All queries are parameterised
  - Another learner can run the API from the README alone
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Task-tracker API

Milestone project for [Work with data](../milestones/milestone-basic-data-and-apis.md), reviewed by a mentor before you move on.

## Problem

A study group needs a shared list of tasks with owners and due dates. Build an HTTP API that stores tasks in a relational database so that other apps can create, read, update and delete them.

## Deliverables

- An ASP.NET Core minimal API with CRUD endpoints for tasks, backed by SQLite
- The database schema script and sample data
- A `.http` file that exercises every endpoint, including failure cases

## How it is assessed

- Every endpoint returns the right status code for success and failure
- Data is stored in a well-designed table with keys and constraints
- All queries are parameterised
- Another learner can run the API from the README alone

## Modules that prepare you

- [Data fundamentals](../modules/module-data-fundamentals.md), lab [Model a college library](../exercises/exercise-data-fundamentals.md)
- [API basics](../modules/module-api-basics.md), lab [Notes API](../exercises/exercise-api-basics.md)
