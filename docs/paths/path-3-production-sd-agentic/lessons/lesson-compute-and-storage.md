---
contentType: lesson
lessonId: lesson-compute-and-storage
pathId: path-3
moduleId: module-cloud-infrastructure-on-azure
title: Compute & storage
objectives:
  - Compute options and when each fits
  - Storage types and redundancy options
  - Scaling up versus scaling out
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Compute & storage

Module: [Cloud infrastructure on Azure](../modules/module-cloud-infrastructure-on-azure.md)

_Where this fits: After networking, this lesson moves to compute & storage so you can apply the previous concept with more depth and better engineering judgment._

Choosing compute and storage means matching the service to the workload: App Service, containers, functions; blobs, queues, tables and databases.

## Key concepts

- Compute options and when each fits
- Storage types and redundancy options
- Scaling up versus scaling out

## Diagram

**Compute And Storage.** Compute options and when each fits; Storage types and redundancy options

```mermaid
flowchart TD
workload[Workload profile] --> compute{Execution pattern}
compute -->|HTTP request| app[App Service or container app]
compute -->|long-running orchestration| aks[AKS]
compute -->|event-triggered task| function[Serverless function]
workload --> data{Data access pattern}
data -->|transactions and relations| sql[(Relational storage)]
data -->|objects and files| blob[(Object storage)]
data -->|low-latency key lookup| keyvalue[(Key-value store)]
app --> data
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

### Real-world example: Compute & storage

In cloud infrastructure on azure, teams use compute & storage to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

For each part of your system, choose a compute and storage service and justify it in a short table with cost and scaling notes.

## Common mistakes

- Choosing a service because it is popular, not because it fits
- Ignoring storage redundancy

## Check your understanding

1. When would you choose serverless functions?
2. What is the difference between scaling up and out?

## Learn more from official sources

- [Azure Storage introduction (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/common/storage-introduction)
- [Kubernetes documentation](https://kubernetes.io/docs/home/)

## Explore further

**Words to search for:** compute & storage, cloud infrastructure on azure, compute & storage best practices, compute & storage design patterns, compute & storage trade-offs, compute & storage implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)
- [Azure Kubernetes Service docs](https://learn.microsoft.com/en-us/azure/aks/)

Next: the module lab, [Infrastructure as code](../exercises/exercise-cloud-infrastructure-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/compute-and-storage>
