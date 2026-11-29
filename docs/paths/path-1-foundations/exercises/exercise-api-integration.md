---
contentType: exercise
exerciseId: exercise-api-integration
pathId: path-1
moduleId: module-api-integration
title: Connect the page to an API
task: 'Make your page load and save data through a real API, and behave well when it fails.'
acceptanceCriteria:
  - Notes load from and save to the API end to end.
  - Every response is checked with `response.ok`.
  - 'Loading, empty and error states are all visible when they happen.'
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Connect the page to an API

Module: [API integration](../modules/module-api-integration.md)

Make your page load and save data through a real API, and behave well when it fails.

## Tasks

1. Load notes from your API with `fetch` when the page opens.
2. Send new notes to the API with a POST request from the form.
3. Show a loading state, an empty state and a clear error message.
4. Stop the API and check the page shows the error instead of breaking.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Notes load from and save to the API end to end.
- Every response is checked with `response.ok`.
- Loading, empty and error states are all visible when they happen.

## Estimated time

About 1 h 45 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Retry a failed request once before showing the error.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/api-integration>
