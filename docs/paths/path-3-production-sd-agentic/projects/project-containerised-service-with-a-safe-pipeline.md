---
contentType: project-brief
projectId: project-containerised-service-with-a-safe-pipeline
pathId: path-3
title: Containerised service with a safe pipeline
problemStatement: 'The ticketing team wants every change to reach production safely and quickly. Containerise one service and build a pipeline that tests, scans and deploys it automatically, with a way back.'
deliverables:
  - Bicep that creates the whole environment
  - A container image and deployment to Azure Container Apps
  - 'A pipeline with tests, scans, approval and a canary or blue-green release'
evaluationCriteria:
  - The environment can be recreated from code with one command
  - A failing test or scan stops the pipeline
  - A bad release is rolled back through the pipeline
  - Every production change traces back to a commit and an approval
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Containerised service with a safe pipeline

Milestone project for [Automate delivery on Azure](../milestones/milestone-automate-delivery.md), reviewed by a mentor before you move on.

## Problem

The ticketing team wants every change to reach production safely and quickly. Containerise one service and build a pipeline that tests, scans and deploys it automatically, with a way back.

## Deliverables

- Bicep that creates the whole environment
- A container image and deployment to Azure Container Apps
- A pipeline with tests, scans, approval and a canary or blue-green release

## How it is assessed

- The environment can be recreated from code with one command
- A failing test or scan stops the pipeline
- A bad release is rolled back through the pipeline
- Every production change traces back to a commit and an approval

## Modules that prepare you

- [Cloud infrastructure on Azure](../modules/module-cloud-infrastructure-on-azure.md), lab [Infrastructure as code](../exercises/exercise-cloud-infrastructure-on-azure.md)
- [Containers & orchestration](../modules/module-containers-and-orchestration.md), lab [Containerise and run](../exercises/exercise-containers-and-orchestration.md)
- [CI/CD pipelines](../modules/module-ci-cd-pipelines.md), lab [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md)
