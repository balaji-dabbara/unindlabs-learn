---
contentType: lesson
lessonId: lesson-scalability
pathId: path-3
moduleId: module-reliability-engineering
title: Scalability
objectives:
  - Stateless services and horizontal scaling
  - Partitioning and sharding data
  - Backpressure and rate limiting
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Scalability

Module: [Reliability engineering](../modules/module-reliability-engineering.md)

A scalable system handles more load by adding resources rather than by being rewritten. Statelessness and partitioning are the main techniques.

## Key concepts

- Stateless services and horizontal scaling
- Partitioning and sharding data
- Backpressure and rate limiting

## Try it

Find one piece of in-memory state in your service that blocks scaling out, move it to a shared store and prove two instances work together.

## Common mistakes

- Session state stored in one server’s memory
- Hot partitions that take all the traffic

## Check your understanding

1. Why do stateless services scale more easily?
2. What is backpressure?

## Learn more from official sources

- [Azure Well-Architected Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/well-architected/)

Next: the module lab, [SLOs and load testing](../exercises/exercise-reliability-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/scalability>
