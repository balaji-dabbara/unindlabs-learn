---
contentType: lesson
lessonId: lesson-release-strategies
pathId: path-3
moduleId: module-ci-cd-pipelines
title: Release strategies
objectives:
  - 'Rolling, blue-green and canary releases'
  - Deployment slots and traffic splitting
  - Watching health signals during a release
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Release strategies

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

Release strategies limit the damage a bad change can do. Blue-green and canary releases expose new versions gradually or let you switch back instantly.

## Key concepts

- Rolling, blue-green and canary releases
- Deployment slots and traffic splitting
- Watching health signals during a release

## Try it

Run a canary release that sends a small share of traffic to a new version, watch error rates and then complete or abort it.

## Common mistakes

- Canaries nobody watches
- Big-bang releases of many changes at once

## Check your understanding

1. How does a canary differ from blue-green?
2. What signals should you watch during a release?

## Learn more from official sources

- [Azure Container Apps documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/release-strategies>
