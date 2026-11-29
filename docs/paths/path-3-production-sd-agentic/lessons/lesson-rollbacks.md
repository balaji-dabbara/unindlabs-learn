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
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Rollbacks

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

_Where this fits: After release strategies, this lesson moves to rollbacks so you can apply the previous concept with more depth and better engineering judgment._

Every release needs a way back. Fast, practised rollbacks turn a bad release from an outage into a short blip.

## Key concepts

- Rolling back code versus rolling forward with a fix
- Database changes that stay backwards compatible
- Practising rollbacks before you need them

## Diagram

**Rollbacks.** Rolling back code versus rolling forward with a fix; Database changes that stay backwards compatible

```mermaid
sequenceDiagram
participant Pipeline
participant App as Application version
participant DB as Database schema
participant Monitor
Pipeline->>DB: Apply backward-compatible schema expansion
Pipeline->>App: Deploy new code
App->>Monitor: Emit health and error signals
alt release unhealthy
  Monitor-->>Pipeline: Alert threshold crossed
  Pipeline->>App: Roll back application version
  Note over DB: Keep additive schema until old code is safe
else release healthy
  Pipeline->>DB: Later remove obsolete field in separate change
end
```

## In the real world

_Real products are simplified here to show the idea._

### Real-world example: Rollbacks

In ci/cd pipelines, teams use rollbacks to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** rollbacks, ci/cd pipelines, rollbacks best practices, rollbacks design patterns, rollbacks trade-offs, rollbacks implementation checklist.

**Further reading:**

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [GitHub Docs](https://docs.github.com/)
- [Martin Fowler](https://martinfowler.com/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/rollbacks>
