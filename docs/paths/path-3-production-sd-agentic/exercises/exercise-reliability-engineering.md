---
contentType: exercise
exerciseId: exercise-reliability-engineering
pathId: path-3
moduleId: module-reliability-engineering
title: SLOs and load testing
task: 'Define what reliable means for your users, then find out where your service breaks.'
acceptanceCriteria:
  - SLOs are measured from your own telemetry.
  - Load test results before and after the fix are recorded.
  - The capacity plan states the limits and what to do when you reach them.
submissionType: report
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: SLOs and load testing

Module: [Reliability engineering](../modules/module-reliability-engineering.md)

Define what reliable means for your users, then find out where your service breaks.

## Tasks

1. Define SLIs and SLOs for two user journeys.
2. Run a load test with Azure Load Testing to find the breaking point.
3. Fix one bottleneck and test again.
4. Calculate the error budget and agree a release policy for when it runs out.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- SLOs are measured from your own telemetry.
- Load test results before and after the fix are recorded.
- The capacity plan states the limits and what to do when you reach them.

## Estimated time

About 3 h of focused work, not counting the stretch goal.

## Submit

Written report, shared with your mentor for review.

## Stretch goal

Test what happens when a dependency fails, with a chaos experiment.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/reliability-engineering>
