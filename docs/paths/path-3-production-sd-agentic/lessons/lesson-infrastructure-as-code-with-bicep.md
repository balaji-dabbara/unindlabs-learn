---
contentType: lesson
lessonId: lesson-infrastructure-as-code-with-bicep
pathId: path-3
moduleId: module-cloud-infrastructure-on-azure
title: Infrastructure as code with Bicep
objectives:
  - 'Resources, parameters, variables and modules in Bicep'
  - Idempotent deployments and what-if previews
  - No manual changes in the portal
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Infrastructure as code with Bicep

Module: [Cloud infrastructure on Azure](../modules/module-cloud-infrastructure-on-azure.md)

Infrastructure as code describes your cloud resources in files that are reviewed, versioned and deployed like application code. Bicep is Azure’s native language for it.

## Key concepts

- Resources, parameters, variables and modules in Bicep
- Idempotent deployments and what-if previews
- No manual changes in the portal

## Try it

Describe your environment in Bicep with parameters for development and production, deploy it from scratch, then delete and recreate it.

## Common mistakes

- Fixing things in the portal and letting code drift
- One huge file instead of modules

## Check your understanding

1. What does a what-if preview show?
2. Why avoid manual portal changes?

## Learn more from official sources

- [Bicep documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/)

Next: the module lab, [Infrastructure as code](../exercises/exercise-cloud-infrastructure-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/infrastructure-as-code-with-bicep>
