---
contentType: exercise
exerciseId: exercise-continuous-integration
pathId: path-2
moduleId: module-continuous-integration
title: CI pipeline
task: Make it impossible to merge code that breaks the build or the tests.
acceptanceCriteria:
  - Every pull request shows a passing or failing check.
  - A pull request with a failing test cannot be merged.
  - 'API, client and browser journey results are visible as required checks before merge.'
  - The workflow file is readable and commented.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: CI pipeline

Module: [Continuous integration](../modules/module-continuous-integration.md)

Make it impossible to merge code that breaks the build or the tests.

## Tasks

1. Add a GitHub Actions workflow that builds and tests the .NET API and React client on every pull request.
2. Run the browser end-to-end booking journey against an isolated test environment in CI.
3. Make the check required before merging.
4. Break a test on purpose in a pull request and show CI blocking it.
5. Cache dependencies to speed up the run.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every pull request shows a passing or failing check.
- A pull request with a failing test cannot be merged.
- API, client and browser journey results are visible as required checks before merge.
- The workflow file is readable and commented.

## Estimated time

About 3 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Publish test results as a summary on the pull request.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/continuous-integration>
