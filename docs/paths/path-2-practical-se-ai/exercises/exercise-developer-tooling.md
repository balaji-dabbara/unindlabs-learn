---
contentType: exercise
exerciseId: exercise-developer-tooling
pathId: path-2
moduleId: module-developer-tooling
title: Script your setup
task: 'Make your project easy for a new teammate to run, and debug a real failure.'
acceptanceCriteria:
  - A new teammate can run the script and build the solution using only the README.
  - No secrets or machine-specific paths are in the repository.
  - The root-cause note explains the bug in two or three sentences.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Script your setup

Module: [Developer tooling](../modules/module-developer-tooling.md)

Make your project easy for a new teammate to run, and debug a real failure.

## Tasks

1. Write a PowerShell script that checks the required tools and versions.
2. Add a NuGet package and use it in the code.
3. Read configuration from `appsettings` and environment variables instead of hard-coded values.
4. Debug a failing test with breakpoints and write down the root cause.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- A new teammate can run the script and build the solution using only the README.
- No secrets or machine-specific paths are in the repository.
- The root-cause note explains the bug in two or three sentences.

## Estimated time

About 3 h 15 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add a dev container definition so the project opens ready to run.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/developer-tooling>
