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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Logs & Application Insights

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

Once your app is live, logs and telemetry are how you know what it is doing. Application Insights collects requests, errors and dependencies for you.

## Key concepts

- Structured logging with `ILogger`
- Requests, dependencies, exceptions and traces in Application Insights
- Finding one user’s request by its operation id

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

Next: the module lab, [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/logs-and-application-insights>
