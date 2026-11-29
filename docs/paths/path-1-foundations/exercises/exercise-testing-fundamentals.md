---
contentType: exercise
exerciseId: exercise-testing-fundamentals
pathId: path-1
moduleId: module-testing-fundamentals
title: Test the task tracker
task: 'Prove your task tracker works, and keeps working, with planned tests.'
acceptanceCriteria:
  - Test cases cover success and failure for each feature.
  - The unit tests pass with `dotnet test`.
  - Every bug found has a matching test.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Test the task tracker

Module: [Testing fundamentals](../modules/module-testing-fundamentals.md)

Prove your task tracker works, and keeps working, with planned tests.

## Tasks

1. Write test cases for creating, completing and deleting tasks, including invalid input.
2. Run them manually against the API and record the results in a table.
3. Write xUnit tests for at least three business rules.
4. Fix any bug the tests reveal and add a test that would have caught it.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Test cases cover success and failure for each feature.
- The unit tests pass with `dotnet test`.
- Every bug found has a matching test.

## Estimated time

About 2 h 15 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Run your unit tests automatically on every push with a simple GitHub Actions workflow.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/testing-fundamentals>
