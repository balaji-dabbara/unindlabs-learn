---
contentType: exercise
exerciseId: exercise-testing-and-quality
pathId: path-2
moduleId: module-testing-and-quality
title: Test the API
task: 'Prove your API works, and keeps working, with automated tests.'
acceptanceCriteria:
  - Tests cover success and failure for every endpoint.
  - 'API, component and end-to-end tests run with documented commands and isolated test data.'
  - The end-to-end test proves one successful booking and one rejected or unauthorised journey.
  - Zero analyser warnings.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Test the API

Module: [Testing & quality](../modules/module-testing-and-quality.md)

Prove your API works, and keeps working, with automated tests.

## Tasks

1. Write unit tests for the business rules.
2. Write integration tests that run against a real test database.
3. Build one feature test-first and show the red and green commits.
4. Turn on code analysers and fix every warning.
5. Write React component tests for booking form validation, loading/error states and accessible user interactions.
6. Write an end-to-end test for a user booking an event, plus a negative case, and run both from one documented command.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Tests cover success and failure for every endpoint.
- API, component and end-to-end tests run with documented commands and isolated test data.
- The end-to-end test proves one successful booking and one rejected or unauthorised journey.
- Zero analyser warnings.

## Estimated time

About 3 h 30 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Measure coverage and add tests for the weakest area.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/testing-and-quality>
