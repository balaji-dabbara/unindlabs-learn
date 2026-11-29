---
contentType: lesson
lessonId: lesson-environments
pathId: path-3
moduleId: module-containers-and-orchestration
title: Environments
objectives:
  - 'Development, staging and production'
  - Configuration per environment
  - Promoting the same artefact through environments
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Environments

Module: [Containers & orchestration](../modules/module-containers-and-orchestration.md)

Separate environments let you test changes safely before users see them. Each should be built the same way, from the same code and pipeline.

## Key concepts

- Development, staging and production
- Configuration per environment
- Promoting the same artefact through environments

## Try it

Set up staging and production from the same Bicep and pipeline, and promote one container image from staging to production without rebuilding it.

## Common mistakes

- Rebuilding for each environment, so production runs untested code
- Staging that nobody keeps up to date

## Check your understanding

1. Why promote the same artefact?
2. How should environments differ?

## Learn more from official sources

- [Using environments for deployment (GitHub Docs)](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)

Next: the module lab, [Containerise and run](../exercises/exercise-containers-and-orchestration.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/environments>
