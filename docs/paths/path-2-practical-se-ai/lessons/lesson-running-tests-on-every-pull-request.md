---
contentType: lesson
lessonId: lesson-running-tests-on-every-pull-request
pathId: path-2
moduleId: module-continuous-integration
title: Running tests on every pull request
objectives:
  - Triggering on `pull_request`
  - Caching dependencies to keep runs fast
  - Publishing test results where reviewers see them
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Running tests on every pull request

Module: [Continuous integration](../modules/module-continuous-integration.md)

Running tests on every pull request means problems are caught before merge, not after. Fast, reliable CI is what lets teams move quickly.

## Key concepts

- Triggering on `pull_request`
- Caching dependencies to keep runs fast
- Publishing test results where reviewers see them

## Try it

Extend your workflow to run on pull requests, cache NuGet packages and publish a test summary. Compare run times with and without the cache.

## Common mistakes

- Flaky tests that teach people to ignore red builds
- CI so slow that people stop waiting for it

## Check your understanding

1. Why is a flaky test dangerous?
2. How does caching speed up CI?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [CI pipeline](../exercises/exercise-continuous-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/running-tests-on-every-pull-request>
