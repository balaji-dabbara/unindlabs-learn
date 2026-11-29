---
contentType: exercise
exerciseId: exercise-ci-cd-pipelines
pathId: path-3
moduleId: module-ci-cd-pipelines
title: Safe release pipeline
task: Build a pipeline that ships safely and can undo a bad release.
acceptanceCriteria:
  - A failing test or security scan stops the pipeline.
  - Rollback restores the previous version without manual server changes.
  - Every production change traces back to a commit and an approval.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Safe release pipeline

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

Build a pipeline that ships safely and can undo a bad release.

## Tasks

1. Build a pipeline: build, test, scan, deploy to staging, approve, deploy to production.
2. Release a change behind a feature flag.
3. Run a blue-green or canary release.
4. Roll back a bad release on purpose.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- A failing test or security scan stops the pipeline.
- Rollback restores the previous version without manual server changes.
- Every production change traces back to a commit and an approval.

## Estimated time

About 4 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Roll back automatically when health checks fail after a release.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/ci-cd-pipelines>
