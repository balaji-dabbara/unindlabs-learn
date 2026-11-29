---
contentType: lesson
lessonId: lesson-deploy
pathId: path-1
moduleId: module-software-engineering-workflow
title: Deploy
objectives:
  - 'Environments such as development, staging and production'
  - Automated pipelines deploy the same way every time
  - Every release needs a way to roll back
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Deploy

Module: [Software engineering workflow](../modules/module-software-engineering-workflow.md)

_Where this fits: Once a change is built and tested, it has to reach users. Deploying is how working code gets from your laptop to production safely._

Deploying puts a new version of software where users can reach it. Good teams make deployment automatic, repeatable and easy to undo.

## Key concepts

- Environments such as development, staging and production
- Automated pipelines deploy the same way every time
- Every release needs a way to roll back

## Diagram

**Deploying through environments.** A new version moves through development and staging before production, and can always be rolled back.

```mermaid
flowchart LR
  dev["Development<br/>your laptop"]
  staging["Staging<br/>test like production"]
  prod["Production<br/>real users"]
  dev -->|"push"| staging
  staging -->|"approved"| prod
  prod -.->|"roll back if broken"| staging
  class dev client
  class staging queue
  class prod data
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

### Staged rollouts in app stores

Large apps often release a new version to a small share of users first and watch for crashes before releasing to everyone. If something breaks, they stop the rollout.

### Deploying to the cloud

Azure App Service, AWS Elastic Beanstalk and Google Cloud Run all accept a new version of your app and switch traffic to it, usually from an automated pipeline.

## Try it

Write the steps you would follow to release a new version of an app, and mark which ones could be automated.

## Common mistakes

- Deploying by hand from your own laptop
- No plan for undoing a bad release

## Check your understanding

1. What is a staging environment for?
2. Why automate deployment?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Deployment strategies**

| Strategy | How it works | Risk |
| --- | --- | --- |
| All at once | Replace the old version everywhere | Highest: everyone gets any bug |
| Rolling | Update servers a few at a time | Medium |
| Blue-green | Run the new version beside the old, then switch traffic | Low: switch back fast |
| Canary | Send a small share of users to the new version first | Lowest: problems hit few users |

**Words to search for:** deployment, environment (dev, test, production), release, rollback, blue-green deployment, continuous delivery, artifact, infrastructure as code.

**Further reading:**

- [What is continuous delivery? (AWS)](https://aws.amazon.com/devops/continuous-delivery/)
- [Safe deployment practices (Azure Well-Architected)](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/safe-deployments)
- [The Twelve-Factor App](https://12factor.net/)

Next: the module lab, [Trace the lifecycle of a feature](../exercises/exercise-software-engineering-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/deploy>
