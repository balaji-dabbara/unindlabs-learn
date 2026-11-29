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
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Feature flags

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

_Where this fits: After rollbacks, this lesson moves to feature flags so you can apply the previous concept with more depth and better engineering judgment._

Feature flags separate deploying code from releasing a feature. You can ship code dark, release to a few users and switch off a problem instantly.

## Key concepts

- Release, experiment and operational flags
- Targeting users and gradual rollout
- Cleaning up old flags

## Diagram

**Feature Flags.** Visual map for Feature Flags: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nFeature Flags]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: Feature flags

In ci/cd pipelines, teams use feature flags to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)

## Explore further

**Words to search for:** feature flags, ci/cd pipelines, feature flags best practices, feature flags design patterns, feature flags trade-offs, feature flags implementation checklist.

**Further reading:**

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [GitHub Docs](https://docs.github.com/)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/feature-flags>
