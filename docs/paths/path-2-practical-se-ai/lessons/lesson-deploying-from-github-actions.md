---
contentType: lesson
lessonId: lesson-deploying-from-github-actions
pathId: path-2
moduleId: module-cloud-basics-on-azure
title: Deploying from GitHub Actions
objectives:
  - Deploy jobs that run after tests pass
  - Environments with approvals for production
  - Authenticating to Azure without long-lived secrets (OpenID Connect)
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Deploying from GitHub Actions

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

_Where this fits: After environments & configuration, this lesson moves to deploying from github actions so you can apply the previous concept with more depth and better engineering judgment._

Deploying from a pipeline makes every release repeatable and traceable. Nobody should need to deploy from their own machine.

## Key concepts

- Deploy jobs that run after tests pass
- Environments with approvals for production
- Authenticating to Azure without long-lived secrets (OpenID Connect)

## Diagram

**From merge to production.** A merge to main deploys to staging automatically. Production needs an approval. The pipeline signs in to Azure with OpenID Connect, not stored passwords.

```mermaid
flowchart LR
  merge["Merge to main"]
  build["Build and test"]
  staging[("Staging<br/>App Service")]
  approve(["Approval"])
  prod[("Production<br/>App Service")]
  ai["Application Insights"]
  merge --> build
  build -->|"deploy"| staging
  staging -->|"verified"| approve
  approve -->|"deploy"| prod
  prod -->|"telemetry"| ai
  class merge client
  class build service
  class staging,prod data
  class approve user
  class ai external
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

### Real-world example: Deploying from GitHub Actions

In cloud basics on azure, teams use deploying from github actions to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Extend your workflow to deploy to staging on merge to `main` and to production after a manual approval.

## Common mistakes

- Deploying even when tests fail
- Storing broad cloud credentials as repository secrets

## Check your understanding

1. What does an environment approval add?
2. Why prefer OpenID Connect over stored credentials?

## Learn more from official sources

- [Using environments for deployment (GitHub Docs)](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

## Explore further

**Words to search for:** deploying from github actions, cloud basics on azure, deploying from github actions best practices, deploying from github actions design patterns, deploying from github actions trade-offs, deploying from github actions implementation checklist.

**Further reading:**

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [GitHub Docs](https://docs.github.com/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)

Next: the module lab, [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/deploying-from-github-actions>
