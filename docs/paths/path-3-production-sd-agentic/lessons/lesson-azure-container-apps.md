---
contentType: lesson
lessonId: lesson-azure-container-apps
pathId: path-3
moduleId: module-containers-and-orchestration
title: Azure Container Apps
objectives:
  - 'Container apps, environments and revisions'
  - 'Scaling rules, including scale to zero'
  - Health probes and ingress
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Azure Container Apps

Module: [Containers & orchestration](../modules/module-containers-and-orchestration.md)

Azure Container Apps runs containers without you managing a cluster. It handles scaling, revisions and ingress for you.

## Key concepts

- Container apps, environments and revisions
- Scaling rules, including scale to zero
- Health probes and ingress

## Try it

Deploy your container to Container Apps with health probes and an HTTP scaling rule, then generate load and watch it scale out and back in.

## Common mistakes

- No health probes, so broken revisions receive traffic
- Scaling rules nobody has tested

## Check your understanding

1. What is a revision?
2. What do health probes protect against?

## Learn more from official sources

- [Azure Container Apps documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [Containerise and run](../exercises/exercise-containers-and-orchestration.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/azure-container-apps>
