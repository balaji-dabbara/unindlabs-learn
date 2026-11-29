---
contentType: lesson
lessonId: lesson-infrastructure-as-code-with-bicep
pathId: path-3
moduleId: module-cloud-infrastructure-on-azure
title: Infrastructure as code with Bicep
objectives:
  - 'Resources, parameters, variables and modules in Bicep'
  - Idempotent deployments and what-if previews
  - No manual changes in the portal
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Infrastructure as code with Bicep

Module: [Cloud infrastructure on Azure](../modules/module-cloud-infrastructure-on-azure.md)

_Where this fits: After compute & storage, this lesson moves to infrastructure as code with bicep so you can apply the previous concept with more depth and better engineering judgment._

Infrastructure as code describes your cloud resources in files that are reviewed, versioned and deployed like application code. Bicep is Azure’s native language for it.

## Key concepts

- Resources, parameters, variables and modules in Bicep
- Idempotent deployments and what-if previews
- No manual changes in the portal

## Diagram

**Infrastructure As Code With Bicep.** Visual map for Infrastructure As Code With Bicep: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nInfrastructure As Code With Bicep]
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

### Real-world example: Infrastructure as code with Bicep

In cloud infrastructure on azure, teams use infrastructure as code with bicep to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Describe your environment in Bicep with parameters for development and production, deploy it from scratch, then delete and recreate it.

## Common mistakes

- Fixing things in the portal and letting code drift
- One huge file instead of modules

## Check your understanding

1. What does a what-if preview show?
2. Why avoid manual portal changes?

## Learn more from official sources

- [Bicep documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)
- [Azure Kubernetes Service docs](https://learn.microsoft.com/en-us/azure/aks/)

## Explore further

**Words to search for:** infrastructure as code with bicep, cloud infrastructure on azure, infrastructure as code with bicep best practices, infrastructure as code with bicep design patterns, infrastructure as code with bicep trade-offs, infrastructure as code with bicep implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Infrastructure as code](../exercises/exercise-cloud-infrastructure-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/infrastructure-as-code-with-bicep>
