---
contentType: lesson
lessonId: lesson-feature-flags
pathId: path-3
moduleId: module-ci-cd-pipelines
title: Feature flags
objectives:
  - 'Release, experiment and operational flags'
  - Targeting users and gradual rollout
  - Cleaning up old flags
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Feature flags

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

Feature flags separate deploying code from releasing a feature. You can ship code dark, release to a few users and switch off a problem instantly.

## Key concepts

- Release, experiment and operational flags
- Targeting users and gradual rollout
- Cleaning up old flags

## Try it

Put a new feature behind a flag, enable it for a test group, then turn it off without a deployment.

## Common mistakes

- Flags that are never removed
- Untested combinations of many flags

## Check your understanding

1. What is the difference between deploying and releasing?
2. Why remove old flags?

## Learn more from official sources

- [Feature toggles (Martin Fowler)](https://martinfowler.com/articles/feature-toggles.html)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/feature-flags>
