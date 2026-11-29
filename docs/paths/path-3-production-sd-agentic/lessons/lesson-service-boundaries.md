---
contentType: lesson
lessonId: lesson-service-boundaries
pathId: path-3
moduleId: module-system-design-and-architecture
title: Service boundaries
objectives:
  - Bounded contexts and data ownership
  - 'Monolith, modular monolith and microservices'
  - 'Coupling, cohesion and the cost of distribution'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Service boundaries

Module: [System design & architecture](../modules/module-system-design-and-architecture.md)

Service boundaries decide what each part of the system owns. Good boundaries follow the business domain and keep services loosely coupled.

## Key concepts

- Bounded contexts and data ownership
- Monolith, modular monolith and microservices
- Coupling, cohesion and the cost of distribution

## Try it

Split the booking system into modules or services, state what data each owns and draw every call between them. Justify whether it should be a monolith or several services.

## Common mistakes

- Microservices before you need them
- Services that share one database and cannot change independently

## Check your understanding

1. What does a service own?
2. When is a modular monolith the better choice?

## Learn more from official sources

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Architecture review](../exercises/exercise-system-design-and-architecture.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/service-boundaries>
