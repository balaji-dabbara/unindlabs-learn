---
contentType: exercise
exerciseId: exercise-cloud-basics-on-azure
pathId: path-2
moduleId: module-cloud-basics-on-azure
title: Deploy through a pipeline
task: Ship your app to staging and production without any manual steps.
acceptanceCriteria:
  - A merge to `main` reaches staging with no manual steps.
  - A production deploy needs an approval.
  - A failed health or smoke check prevents promotion to production.
  - 'A trace shows the request and a dependency, with sensitive values redacted.'
  - A tested alert identifies the failed health signal and has a documented response or mentor-sandbox simulation.
  - 'The team demonstrates or simulates a rollback, records the trigger and verifies the recovered release.'
submissionType: demo
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Deploy through a pipeline

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

Ship your app to staging and production without any manual steps.

## Tasks

1. Create staging and production environments on Azure App Service.
2. Extend your workflow to deploy to staging on merge and to production after approval.
3. Keep connection strings in app settings, not in code.
4. Use short-lived federated identity where supported; keep cloud credentials out of workflow files and logs.
5. Run a post-deploy health check and smoke test against staging before production approval.
6. Trace one request across the API and a database or AI dependency, and configure and test one actionable failure alert.
7. Rehearse a rollback to the last known healthy release and verify the health check and smoke journey after recovery.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- A merge to `main` reaches staging with no manual steps.
- A production deploy needs an approval.
- A failed health or smoke check prevents promotion to production.
- A trace shows the request and a dependency, with sensitive values redacted.
- A tested alert identifies the failed health signal and has a documented response or mentor-sandbox simulation.
- The team demonstrates or simulates a rollback, records the trigger and verifies the recovered release.

## Estimated time

About 4 h of focused work, not counting the stretch goal.

## Submit

Live demo, shared with your mentor for review.

## Stretch goal

Add a health-check endpoint and an alert when it fails.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/cloud-basics-on-azure>
