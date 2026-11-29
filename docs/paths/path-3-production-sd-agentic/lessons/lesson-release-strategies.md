---
contentType: lesson
lessonId: lesson-release-strategies
pathId: path-3
moduleId: module-ci-cd-pipelines
title: Release strategies
objectives:
  - 'Rolling, blue-green and canary releases'
  - Deployment slots and traffic splitting
  - Watching health signals during a release
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Release strategies

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

_Where this fits: After github actions & azure devops pipelines, this lesson moves to release strategies so you can apply the previous concept with more depth and better engineering judgment._

Release strategies limit the damage a bad change can do. Blue-green and canary releases expose new versions gradually or let you switch back instantly.

## Key concepts

- Rolling, blue-green and canary releases
- Deployment slots and traffic splitting
- Watching health signals during a release

## Diagram

**A canary release.** Most traffic stays on the current version while a small share goes to the new one. If health signals stay good, traffic shifts; if not, the canary is removed.

```mermaid
flowchart LR
  users(["Users"])
  router["Traffic split"]
  stable[("Version 1<br/>90% of traffic")]
  canary{{"Version 2 canary<br/>10% of traffic"}}
  monitor["Health signals<br/>errors, latency"]
  users --> router
  router --> stable
  router --> canary
  canary -->|"watch"| monitor
  monitor -.->|"promote or abort"| router
  class users user
  class router service
  class stable data
  class canary agent
  class monitor external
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

### Real-world example: Release strategies

In ci/cd pipelines, teams use release strategies to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Run a canary release that sends a small share of traffic to a new version, watch error rates and then complete or abort it.

## Common mistakes

- Canaries nobody watches
- Big-bang releases of many changes at once

## Check your understanding

1. How does a canary differ from blue-green?
2. What signals should you watch during a release?

## Learn more from official sources

- [Azure Container Apps documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/container-apps/)
- [SRE Book](https://sre.google/sre-book/table-of-contents/)

## Explore further

**Words to search for:** release strategies, ci/cd pipelines, release strategies best practices, release strategies design patterns, release strategies trade-offs, release strategies implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)
- [Docker Docs](https://docs.docker.com/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/release-strategies>
