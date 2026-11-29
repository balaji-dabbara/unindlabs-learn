---
contentType: lesson
lessonId: lesson-data-and-caching
pathId: path-3
moduleId: module-system-design-and-architecture
title: Data & caching
objectives:
  - 'Choosing relational, document and key-value stores'
  - 'Cache-aside, expiry and invalidation'
  - Read replicas and consistency
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data & caching

Module: [System design & architecture](../modules/module-system-design-and-architecture.md)

Where data lives and how it is cached decides much of a system’s speed and correctness. Caching helps only when you understand what can go stale.

## Key concepts

- Choosing relational, document and key-value stores
- Cache-aside, expiry and invalidation
- Read replicas and consistency

## Try it

Add a cache-aside cache for event details, choose an expiry and describe what a user sees when the data is stale.

## Common mistakes

- Caching data that must be exact, such as seat availability
- No plan for invalidation

## Check your understanding

1. How does cache-aside work?
2. What data should never be served stale?

## Learn more from official sources

- [Cloud design patterns (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/patterns/)

Next: the module lab, [Architecture review](../exercises/exercise-system-design-and-architecture.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/data-and-caching>
