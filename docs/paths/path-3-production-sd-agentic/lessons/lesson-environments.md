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

**Environments.** Development, staging and production; Configuration per environment

```mermaid
sequenceDiagram
participant CI
participant Dev as Development
participant Stage as Staging
participant Prod as Production
CI->>CI: Build one versioned artifact
CI->>Dev: Deploy artifact and test
Dev-->>CI: Checks pass
CI->>Stage: Promote same artifact
Stage-->>CI: Approval and health checks
CI->>Prod: Promote same artifact
Prod-->>CI: Observe health signals
Note over Dev,Prod: Configuration differs but the artifact does not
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
