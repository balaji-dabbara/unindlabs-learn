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

**Feature Flags.** Release, experiment and operational flags; Targeting users and gradual rollout

```mermaid
stateDiagram-v2
[*] --> Disabled
Disabled --> Internal: enable for staff
Internal --> Canary: enable for small cohort
Canary --> Gradual: health metrics pass
Gradual --> Enabled: full rollout
Canary --> Disabled: error or safety regression
Gradual --> Disabled: rollback switch
Enabled --> Cleanup: remove obsolete flag code
Cleanup --> [*]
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
