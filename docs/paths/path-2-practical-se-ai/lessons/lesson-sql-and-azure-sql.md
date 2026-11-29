---
contentType: lesson
lessonId: lesson-sql-and-azure-sql
pathId: path-2
moduleId: module-databases
title: SQL & Azure SQL
objectives:
  - 'Joins, aggregates and subqueries in T-SQL'
  - Indexes and reading a query plan
  - 'Managed databases: backups, scaling and security'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: SQL & Azure SQL

Module: [Databases](../modules/module-databases.md)

Azure SQL is a managed SQL Server database in the cloud. Writing good SQL and understanding indexes matters even when an ORM writes most queries for you.

## Key concepts

- Joins, aggregates and subqueries in T-SQL
- Indexes and reading a query plan
- Managed databases: backups, scaling and security

## Try it

Write a report query that joins events, bookings and users, then add an index and compare the query plan before and after.

## Common mistakes

- Selecting every column with `SELECT *`
- Adding indexes without measuring

## Check your understanding

1. What does an index trade off?
2. What does a managed database take care of for you?

## Learn more from official sources

- [Azure SQL documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/)

Next: the module lab, [Schema and migrations](../exercises/exercise-databases.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/sql-and-azure-sql>
