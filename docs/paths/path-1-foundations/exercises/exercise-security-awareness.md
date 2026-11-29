---
contentType: exercise
exerciseId: exercise-security-awareness
pathId: path-1
moduleId: module-security-awareness
title: Secure the task tracker
task: Find and fix the most common security mistakes in your own application.
acceptanceCriteria:
  - 'Invalid input is rejected on the server, not only in the browser.'
  - No secrets are in the code or the repository.
  - Your notes explain authentication and authorisation with an example from your app.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Secure the task tracker

Module: [Security awareness](../modules/module-security-awareness.md)

Find and fix the most common security mistakes in your own application.

## Tasks

1. Write down who should be able to do what in your app, separating authentication from authorisation.
2. Validate every input on the server and return clear 400 errors.
3. Move every secret, such as a connection string, out of the code into configuration or user secrets.
4. Search your Git history for secrets and record what you found.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Invalid input is rejected on the server, not only in the browser.
- No secrets are in the code or the repository.
- Your notes explain authentication and authorisation with an example from your app.

## Estimated time

About 2 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add a simple sign-in so that only signed-in users can delete tasks.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/security-awareness>
