---
contentType: exercise
exerciseId: exercise-api-basics
pathId: path-1
moduleId: module-api-basics
title: Notes API
task: 'Build a small HTTP API for personal notes, and test every endpoint before anyone else uses it.'
acceptanceCriteria:
  - Every endpoint behaves as the README describes.
  - 'Invalid input returns 400 with a clear message, and missing notes return 404.'
  - Data survives an API restart.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Notes API

Module: [API basics](../modules/module-api-basics.md)

Build a small HTTP API for personal notes, and test every endpoint before anyone else uses it.

## Tasks

1. Create a minimal API with endpoints to list, create, read, update and delete notes.
2. Store notes in SQLite.
3. Return the right status code (200, 201, 400, 404) for each case.
4. Write a `.http` file that calls every endpoint, including the failure cases.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every endpoint behaves as the README describes.
- Invalid input returns 400 with a clear message, and missing notes return 404.
- Data survives an API restart.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add keyword search with a query string parameter.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/api-basics>
