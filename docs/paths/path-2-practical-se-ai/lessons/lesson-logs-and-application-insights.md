---
contentType: lesson
lessonId: lesson-logs-and-application-insights
pathId: path-2
moduleId: module-cloud-basics-on-azure
title: Logs & Application Insights
objectives:
  - Structured logging with `ILogger`
  - 'Requests, dependencies, exceptions and traces in Application Insights'
  - Finding one user’s request by its operation id
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Logs & Application Insights

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

_Where this fits: After deploying from github actions, this lesson moves to logs & application insights so you can apply the previous concept with more depth and better engineering judgment._

Once your app is live, logs and telemetry are how you know what it is doing. Application Insights collects requests, errors and dependencies for you.

## Key concepts

- Structured logging with `ILogger`
- Requests, dependencies, exceptions and traces in Application Insights
- Finding one user’s request by its operation id

## Diagram

**Logs And Application Insights.** Visual map for Logs And Application Insights: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nLogs And Application Insights]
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

### Real-world example: Logs & Application Insights

In cloud basics on azure, teams use logs & application insights to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Add Application Insights to your app, make a request that fails, and find its exception and full trace in the portal.

## Common mistakes

- Logging sensitive data
- Logging so much that real problems are buried

## Check your understanding

1. Why use structured logs?
2. What can Application Insights show about a single request?

## Learn more from official sources

- [Application Insights overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)

## Explore further

**Words to search for:** logs & application insights, cloud basics on azure, logs & application insights best practices, logs & application insights design patterns, logs & application insights trade-offs, logs & application insights implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Azure Bicep documentation](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)

Next: the module lab, [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/logs-and-application-insights>
