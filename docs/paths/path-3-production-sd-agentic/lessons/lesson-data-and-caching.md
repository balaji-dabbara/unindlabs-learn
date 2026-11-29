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
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data & caching

Module: [System design & architecture](../modules/module-system-design-and-architecture.md)

_Where this fits: After service boundaries, this lesson moves to data & caching so you can apply the previous concept with more depth and better engineering judgment._

Where data lives and how it is cached decides much of a system’s speed and correctness. Caching helps only when you understand what can go stale.

## Key concepts

- Choosing relational, document and key-value stores
- Cache-aside, expiry and invalidation
- Read replicas and consistency

## Diagram

**Cache-aside reads.** The service checks the cache first. On a miss it reads the database and fills the cache with an expiry. Writes update the database and invalidate the cached copy.

```mermaid
flowchart LR
  client["Client"]
  svc["Events service"]
  cache[["Redis cache<br/>with expiry"]]
  db[("Azure SQL")]
  client -->|"GET event"| svc
  svc -->|"1. check"| cache
  svc -->|"2. on miss, read"| db
  db -.->|"3. fill cache"| cache
  class client client
  class svc service
  class cache queue
  class db data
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

### Real-world example: Data & caching

In system design & architecture, teams use data & caching to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** data & caching, system design & architecture, data & caching best practices, data & caching design patterns, data & caching trade-offs, data & caching implementation checklist.

**Further reading:**

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)

Next: the module lab, [Architecture review](../exercises/exercise-system-design-and-architecture.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/data-and-caching>
