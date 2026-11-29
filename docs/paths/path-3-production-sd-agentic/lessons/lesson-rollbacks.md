---
contentType: lesson
lessonId: lesson-rollbacks
pathId: path-3
moduleId: module-ci-cd-pipelines
title: Rollbacks
objectives:
  - Rolling back code versus rolling forward with a fix
  - Database changes that stay backwards compatible
  - Practising rollbacks before you need them
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Rollbacks

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

Every release needs a way back. Fast, practised rollbacks turn a bad release from an outage into a short blip.

## Key concepts

- Rolling back code versus rolling forward with a fix
- Database changes that stay backwards compatible
- Practising rollbacks before you need them

## Try it

Release a deliberately broken version and roll it back through your pipeline. Record how long it took and what you would automate.

## Common mistakes

- Database migrations that make rollback impossible
- Rollback steps that exist only in someone’s head

## Check your understanding

1. When is rolling forward better than rolling back?
2. How do you keep migrations rollback-safe?

## Learn more from official sources

- [Site Reliability Engineering book](https://sre.google/sre-book/table-of-contents/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/rollbacks>
