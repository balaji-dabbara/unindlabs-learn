---
contentType: lesson
lessonId: lesson-environments
pathId: path-3
moduleId: module-containers-and-orchestration
title: Environments
objectives:
  - 'Development, staging and production'
  - Configuration per environment
  - Promoting the same artefact through environments
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Environments

Module: [Containers & orchestration](../modules/module-containers-and-orchestration.md)

_Where this fits: After aks basics, this lesson moves to environments so you can apply the previous concept with more depth and better engineering judgment._

Separate environments let you test changes safely before users see them. Each should be built the same way, from the same code and pipeline.

## Key concepts

- Development, staging and production
- Configuration per environment
- Promoting the same artefact through environments

## Diagram

**Environments.** Visual map for Environments: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nEnvironments]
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

### Real-world example: Environments

In containers & orchestration, teams use environments to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Set up staging and production from the same Bicep and pipeline, and promote one container image from staging to production without rebuilding it.

## Common mistakes

- Rebuilding for each environment, so production runs untested code
- Staging that nobody keeps up to date

## Check your understanding

1. Why promote the same artefact?
2. How should environments differ?

## Learn more from official sources

- [Using environments for deployment (GitHub Docs)](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** environments, containers & orchestration, environments best practices, environments design patterns, environments trade-offs, environments implementation checklist.

**Further reading:**

- [Kubernetes documentation](https://kubernetes.io/docs/home/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Containerise and run](../exercises/exercise-containers-and-orchestration.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/environments>
