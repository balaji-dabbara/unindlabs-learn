---
contentType: lesson
lessonId: lesson-networking
pathId: path-3
moduleId: module-cloud-infrastructure-on-azure
title: Networking
objectives:
  - 'Virtual networks, subnets and network security groups'
  - Private endpoints for platform services
  - DNS and ingress
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Networking

Module: [Cloud infrastructure on Azure](../modules/module-cloud-infrastructure-on-azure.md)

_Where this fits: This module begins with networking, setting the foundation for everything that follows in cloud infrastructure on azure. Focus on understanding the reasoning first, then map each idea to your project work._

Cloud networking controls what can talk to what. Private networking keeps databases and internal services off the public internet.

## Key concepts

- Virtual networks, subnets and network security groups
- Private endpoints for platform services
- DNS and ingress

## Diagram

**Private networking on Azure.** Only the ingress is public. The app reaches its database and Key Vault through private endpoints inside the virtual network, so neither is exposed to the internet.

```mermaid
flowchart LR
  internet(["Internet users"])
  ingress["Ingress<br/>HTTPS only"]
  app["Container app<br/>app subnet"]
  sql[("Azure SQL<br/>private endpoint")]
  kv[("Key Vault<br/>private endpoint")]
  internet -->|"public"| ingress
  ingress --> app
  app -->|"private"| sql
  app -->|"managed identity"| kv
  class internet user
  class ingress,app service
  class sql,kv data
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

### Real-world example: Networking

In cloud infrastructure on azure, teams use networking to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Put your database behind a private endpoint so only your app can reach it, and prove that it is unreachable from the internet.

## Common mistakes

- Databases with public access left on
- Overlapping address ranges that block future connections

## Check your understanding

1. What is a private endpoint?
2. Why keep databases off the public internet?

## Learn more from official sources

- [Azure networking overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/networking/fundamentals/networking-overview)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** networking, cloud infrastructure on azure, networking best practices, networking design patterns, networking trade-offs, networking implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [Infrastructure as code](../exercises/exercise-cloud-infrastructure-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/networking>
