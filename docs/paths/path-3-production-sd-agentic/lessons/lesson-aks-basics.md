---
contentType: lesson
lessonId: lesson-aks-basics
pathId: path-3
moduleId: module-containers-and-orchestration
title: AKS basics
objectives:
  - 'Pods, deployments and services'
  - 'Requests, limits and autoscaling'
  - When AKS is worth it compared with Container Apps
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: AKS basics

Module: [Containers & orchestration](../modules/module-containers-and-orchestration.md)

_Where this fits: After azure container apps, this lesson moves to aks basics so you can apply the previous concept with more depth and better engineering judgment._

Azure Kubernetes Service runs Kubernetes for you. It gives the most control over containers, at the cost of more to learn and operate.

## Key concepts

- Pods, deployments and services
- Requests, limits and autoscaling
- When AKS is worth it compared with Container Apps

## Diagram

**Aks Basics.** Visual map for Aks Basics: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nAks Basics]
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

### Real-world example: AKS basics

In containers & orchestration, teams use aks basics to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Deploy your container to an AKS cluster with a deployment and a service, set resource requests and limits, and compare the effort with Container Apps.

## Common mistakes

- Choosing Kubernetes for a simple app
- No resource limits, so one pod starves others

## Check your understanding

1. What is a pod?
2. When would you choose AKS over Container Apps?

## Learn more from official sources

- [Azure Kubernetes Service documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/aks/)
- [Kubernetes documentation](https://kubernetes.io/docs/home/)

## Explore further

**Words to search for:** aks basics, containers & orchestration, aks basics best practices, aks basics design patterns, aks basics trade-offs, aks basics implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Containerise and run](../exercises/exercise-containers-and-orchestration.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/aks-basics>
