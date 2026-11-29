---
contentType: project-brief
projectId: project-full-stack-app-on-azure
pathId: path-2
title: Full-stack app on Azure
problemStatement: The events team wants a public website for students to browse and book events. Build a React front end for your API and deploy the whole app to Azure through a pipeline.
deliverables:
  - 'A React and TypeScript front end with loading, empty and error states'
  - Staging and production environments on Azure App Service
  - 'A pipeline that tests API and client changes, deploys to staging, runs smoke checks and deploys to production after approval'
  - 'A browser test for a successful booking and a rejected booking, run in CI'
  - Application Insights evidence for a request-to-database trace and a tested health alert
evaluationCriteria:
  - The live app works end to end in production
  - 'A failing API, client or browser test blocks the pull request; staging smoke checks gate production promotion'
  - 'Tests prove authentication, authorisation and user-owned booking access'
  - Telemetry shows a correlated request and dependency without sensitive prompt or user data
  - Accessibility score of 90 or above
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Full-stack app on Azure

Milestone project for [Ship a full-stack app to Azure](../milestones/milestone-full-stack-cloud.md), reviewed by a mentor before you move on.

## Problem

The events team wants a public website for students to browse and book events. Build a React front end for your API and deploy the whole app to Azure through a pipeline.

## Deliverables

- A React and TypeScript front end with loading, empty and error states
- Staging and production environments on Azure App Service
- A pipeline that tests API and client changes, deploys to staging, runs smoke checks and deploys to production after approval
- A browser test for a successful booking and a rejected booking, run in CI
- Application Insights evidence for a request-to-database trace and a tested health alert

## How it is assessed

- The live app works end to end in production
- A failing API, client or browser test blocks the pull request; staging smoke checks gate production promotion
- Tests prove authentication, authorisation and user-owned booking access
- Telemetry shows a correlated request and dependency without sensitive prompt or user data
- Accessibility score of 90 or above

## Modules that prepare you

- [React with TypeScript](../modules/module-react-with-typescript.md), lab [Booking front end](../exercises/exercise-react-with-typescript.md)
- [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md), lab [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md)
