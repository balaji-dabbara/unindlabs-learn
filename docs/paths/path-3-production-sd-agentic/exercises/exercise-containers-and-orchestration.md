---
contentType: exercise
exerciseId: exercise-containers-and-orchestration
pathId: path-3
moduleId: module-containers-and-orchestration
title: Containerise and run
task: Package your service as a container and run it so that it heals and scales itself.
acceptanceCriteria:
  - The image builds reproducibly and runs as non-root.
  - Unhealthy containers are restarted automatically.
  - Scaling out and back in is shown with evidence.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Containerise and run

Module: [Containers & orchestration](../modules/module-containers-and-orchestration.md)

Package your service as a container and run it so that it heals and scales itself.

## Tasks

1. Write a multi-stage Dockerfile that produces a small image running as a non-root user.
2. Run the service and its dependencies locally with Docker Compose.
3. Deploy to Azure Container Apps with health probes.
4. Scale on HTTP load and capture the evidence.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The image builds reproducibly and runs as non-root.
- Unhealthy containers are restarted automatically.
- Scaling out and back in is shown with evidence.

## Estimated time

About 4 h 45 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Deploy the same image to AKS.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/containers-and-orchestration>
