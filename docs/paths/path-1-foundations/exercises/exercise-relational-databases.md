---
contentType: exercise
exerciseId: exercise-relational-databases
pathId: path-1
moduleId: module-relational-databases
title: First database
task: Create a small relational database and see how keys and relationships protect your data.
acceptanceCriteria:
  - Every table has a primary key.
  - The foreign keys reject the invalid enrolment.
  - The script runs on an empty database without errors.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: First database

Module: [Relational databases](../modules/module-relational-databases.md)

Create a small relational database and see how keys and relationships protect your data.

## Tasks

1. Create SQLite tables for students and courses, each with a primary key.
2. Add an enrolments table that links them with foreign keys.
3. Insert five students, three courses and eight enrolments.
4. Try to enrol a student in a course that does not exist and record what happens.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every table has a primary key.
- The foreign keys reject the invalid enrolment.
- The script runs on an empty database without errors.

## Estimated time

About 2 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Draw your tables as a Mermaid ER diagram.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/relational-databases>
