---
contentType: lesson
lessonId: lesson-events-and-messaging
pathId: path-3
moduleId: module-system-design-and-architecture
title: Events & messaging
objectives:
  - Queues versus publish-subscribe
  - At-least-once delivery and idempotent handlers
  - Dead-letter queues and retries
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Events & messaging

Module: [System design & architecture](../modules/module-system-design-and-architecture.md)

Messaging lets services work together without waiting on each other. Queues and events make systems more resilient, but add new failure modes.

## Key concepts

- Queues versus publish-subscribe
- At-least-once delivery and idempotent handlers
- Dead-letter queues and retries

## Diagram

**Booking confirmations through a queue.** The booking service publishes an event and returns straight away. An idempotent worker sends the email; messages that keep failing move to a dead-letter queue for investigation.

```mermaid
flowchart LR
  booking["Booking service"]
  queue[["Service Bus queue"]]
  worker["Email worker<br/>idempotent"]
  email["Email provider"]
  dlq[["Dead-letter queue"]]
  booking -->|"BookingConfirmed"| queue
  queue -->|"deliver (at least once)"| worker
  worker -->|"send"| email
  queue -->|"after max retries"| dlq
  class booking,worker service
  class queue,dlq queue
  class email external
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

Design how booking confirmation emails are sent through a queue. Make the handler idempotent and say what happens to a message that keeps failing.

## Common mistakes

- Handlers that send duplicate emails when a message is redelivered
- No dead-letter handling

## Check your understanding

1. Why must message handlers be idempotent?
2. What is a dead-letter queue for?

## Learn more from official sources

- [Cloud design patterns (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/patterns/)

Next: the module lab, [Architecture review](../exercises/exercise-system-design-and-architecture.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/events-and-messaging>
