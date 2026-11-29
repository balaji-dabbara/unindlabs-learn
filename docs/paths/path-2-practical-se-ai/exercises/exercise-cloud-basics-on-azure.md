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
  - You can show a request trace in Application Insights.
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
4. Send logs and requests to Application Insights and find one real request.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- A merge to `main` reaches staging with no manual steps.
- A production deploy needs an approval.
- You can show a request trace in Application Insights.

## Estimated time

About 3 h of focused work, not counting the stretch goal.

## Submit

Live demo, shared with your mentor for review.

## Stretch goal

Add a health-check endpoint and an alert when it fails.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/cloud-basics-on-azure>
