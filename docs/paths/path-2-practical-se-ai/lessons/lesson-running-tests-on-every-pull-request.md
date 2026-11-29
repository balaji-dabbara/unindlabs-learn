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

## Diagram

**Continuous integration on a pull request.** Every pull request triggers the workflow. Only a green check and an approval let the change into main.

```mermaid
flowchart LR
  dev(["Developer"])
  pr["Pull request"]
  ci["GitHub Actions<br/>build, format, test"]
  review(["Code review<br/>required approval"])
  main[("main branch<br/>protected")]
  dev -->|"push branch"| pr
  pr -->|"trigger"| ci
  pr --> review
  ci -->|"check passes"| main
  review -->|"approved"| main
  class dev,review user
  class pr client
  class ci service
  class main data
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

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
