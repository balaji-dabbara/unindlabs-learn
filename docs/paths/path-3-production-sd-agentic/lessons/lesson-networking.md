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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Networking

Module: [Cloud infrastructure on Azure](../modules/module-cloud-infrastructure-on-azure.md)

Cloud networking controls what can talk to what. Private networking keeps databases and internal services off the public internet.

## Key concepts

- Virtual networks, subnets and network security groups
- Private endpoints for platform services
- DNS and ingress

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

Next: the module lab, [Infrastructure as code](../exercises/exercise-cloud-infrastructure-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/networking>
