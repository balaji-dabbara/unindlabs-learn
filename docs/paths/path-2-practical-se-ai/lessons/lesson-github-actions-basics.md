---
contentType: lesson
lessonId: lesson-github-actions-basics
pathId: path-2
moduleId: module-continuous-integration
title: GitHub Actions basics
objectives:
  - 'Workflows, jobs, steps and runners'
  - Triggers such as `push` and `pull_request`
  - Using marketplace actions and pinning versions
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: GitHub Actions basics

Module: [Continuous integration](../modules/module-continuous-integration.md)

GitHub Actions runs automated workflows when things happen in your repository, such as a push or a pull request. It is the foundation of CI.

## Key concepts

- Workflows, jobs, steps and runners
- Triggers such as `push` and `pull_request`
- Using marketplace actions and pinning versions

## Try it

Write a workflow that restores, builds and tests your solution on every push. Break the build on purpose and read the logs.

## Common mistakes

- Copying workflows you do not understand
- Using unpinned third-party actions

## Check your understanding

1. What is the difference between a job and a step?
2. Why pin action versions?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [CI pipeline](../exercises/exercise-continuous-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/github-actions-basics>
