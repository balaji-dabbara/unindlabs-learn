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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Environments & configuration

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

Staging and production should run the same code with different configuration. Keeping configuration outside the code makes releases predictable.

## Key concepts

- App settings and connection strings per environment
- Matching staging to production as closely as practical
- Keeping secrets out of the repository and the pipeline logs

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

Next: the module lab, [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/environments-and-configuration>
