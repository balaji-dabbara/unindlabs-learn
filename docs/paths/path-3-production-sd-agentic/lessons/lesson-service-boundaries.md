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

## Diagram

**Booking system service boundaries.** Each service owns its own data and talks to others through APIs or events, never through another service's database.

```mermaid
flowchart LR
  web["Web and mobile clients"]
  gw["API gateway"]
  events["Events service"]
  booking["Booking service"]
  payments["Payments service"]
  edb[("Events DB")]
  bdb[("Bookings DB")]
  pdb[("Payments DB")]
  web -->|"HTTPS"| gw
  gw --> events
  gw --> booking
  gw --> payments
  events --> edb
  booking --> bdb
  payments --> pdb
  class web client
  class gw,events,booking,payments service
  class edb,bdb,pdb data
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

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
