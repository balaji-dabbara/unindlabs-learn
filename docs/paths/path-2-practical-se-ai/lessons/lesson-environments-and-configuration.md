---
contentType: lesson
lessonId: lesson-environments-and-configuration
pathId: path-2
moduleId: module-cloud-basics-on-azure
title: Environments & configuration
objectives:
  - App settings and connection strings per environment
  - Matching staging to production as closely as practical
  - Keeping secrets out of the repository and the pipeline logs
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Environments & configuration

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

_Where this fits: After deploying to azure app service, this lesson moves to environments & configuration so you can apply the previous concept with more depth and better engineering judgment._

Staging and production should run the same code with different configuration. Keeping configuration outside the code makes releases predictable.

## Key concepts

- App settings and connection strings per environment
- Matching staging to production as closely as practical
- Keeping secrets out of the repository and the pipeline logs

## Diagram

**Environments And Configuration.** Visual map for Environments And Configuration: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nEnvironments And Configuration]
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

### Real-world example: Environments & configuration

In cloud basics on azure, teams use environments & configuration to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Create staging and production apps with their own settings. Show that the same build runs in both, configured only by app settings.

## Common mistakes

- Staging that is so different it hides production bugs
- Secrets printed in logs

## Check your understanding

1. Why should staging resemble production?
2. Where should production secrets live?

## Learn more from official sources

- [Configuration in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** environments & configuration, cloud basics on azure, environments & configuration best practices, environments & configuration design patterns, environments & configuration trade-offs, environments & configuration implementation checklist.

**Further reading:**

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)
- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)

Next: the module lab, [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/environments-and-configuration>
