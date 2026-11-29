---
contentType: lesson
lessonId: lesson-microsoft-entra-id-and-access-control
pathId: path-3
moduleId: module-security-in-production
title: Microsoft Entra ID & access control
objectives:
  - 'App registrations, tokens and scopes'
  - Role-based access control for users and for Azure resources
  - Managed identities for services
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Microsoft Entra ID & access control

Module: [Security in production](../modules/module-security-in-production.md)

_Where this fits: This module begins with microsoft entra id & access control, setting the foundation for everything that follows in security in production. Focus on understanding the reasoning first, then map each idea to your project work._

Microsoft Entra ID provides identity for users and services. Role-based access control makes sure each one can do only what it needs.

## Key concepts

- App registrations, tokens and scopes
- Role-based access control for users and for Azure resources
- Managed identities for services

## Diagram

**Microsoft Entra Id And Access Control.** Visual map for Microsoft Entra Id And Access Control: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nMicrosoft Entra Id And Access Control]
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

### Real-world example: Microsoft Entra ID & access control

In security in production, teams use microsoft entra id & access control to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Add Entra ID sign-in to your API with two roles, and give the API a managed identity to reach the database without a password.

## Common mistakes

- Granting Owner or Contributor when a narrow role would do
- Shared accounts for services

## Check your understanding

1. What is a managed identity?
2. Why prefer narrow roles?

## Learn more from official sources

- [Microsoft Entra ID documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)

## Explore further

**Words to search for:** microsoft entra id & access control, security in production, microsoft entra id & access control best practices, microsoft entra id & access control design patterns, microsoft entra id & access control trade-offs, microsoft entra id & access control implementation checklist.

**Further reading:**

- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)
- [Microsoft Learn](https://learn.microsoft.com/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/microsoft-entra-id-and-access-control>
