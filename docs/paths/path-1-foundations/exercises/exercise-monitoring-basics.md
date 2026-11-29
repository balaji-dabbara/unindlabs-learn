---
contentType: exercise
exerciseId: exercise-monitoring-basics
pathId: path-1
moduleId: module-monitoring-basics
title: Make the app observable
task: Make your app tell you when something is wrong.
acceptanceCriteria:
  - Every request and error appears in the logs with useful detail.
  - No internal error details are returned to the user.
  - The health check fails when the database is unavailable.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Make the app observable

Module: [Monitoring basics](../modules/module-monitoring-basics.md)

Make your app tell you when something is wrong.

## Tasks

1. Add structured logging for each API request and every error.
2. Return friendly error responses while logging the details.
3. Add a `/health` endpoint that checks the database connection.
4. Break the database connection on purpose and show what the logs and health check report.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every request and error appears in the logs with useful detail.
- No internal error details are returned to the user.
- The health check fails when the database is unavailable.

## Estimated time

About 2 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Count errors per endpoint and print a summary when the app stops.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/monitoring-basics>
