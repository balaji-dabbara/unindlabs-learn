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
  - 'Running .NET, React component and browser end-to-end checks against isolated test data'
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Running tests on every pull request

Module: [Continuous integration](../modules/module-continuous-integration.md)

_Where this fits: After github actions basics, this lesson moves to running tests on every pull request so you can apply the previous concept with more depth and better engineering judgment._

Running tests on every pull request means problems are caught before merge, not after. Fast, reliable CI is what lets teams move quickly.

## Key concepts

- Triggering on `pull_request`
- Caching dependencies to keep runs fast
- Publishing test results where reviewers see them
- Running .NET, React component and browser end-to-end checks against isolated test data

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

## In the real world

_Real products are simplified here to show the idea._

### Checking the complete booking journey on a pull request

For each pull request, CI runs API and React tests, then starts an isolated test environment for Playwright to sign in, book an available event and verify a full-event failure. Unique test data and stable accessible selectors keep parallel runs independent and reduce flaky retries.

## Try it

Extend your workflow to build and test the API and React client on pull requests, run a browser booking journey against isolated test data, cache dependencies and publish a test summary. Break one check and prove the required status blocks merging.

## Common mistakes

- Flaky tests that teach people to ignore red builds
- CI so slow that people stop waiting for it

## Check your understanding

1. Why is a flaky test dangerous?
2. How does caching speed up CI?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

## Explore further

**Words to search for:** running tests on every pull request, continuous integration, running tests on every pull request best practices, running tests on every pull request design patterns, running tests on every pull request trade-offs, running tests on every pull request implementation checklist.

**Further reading:**

- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [React documentation](https://react.dev/)

Next: the module lab, [CI pipeline](../exercises/exercise-continuous-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/running-tests-on-every-pull-request>
