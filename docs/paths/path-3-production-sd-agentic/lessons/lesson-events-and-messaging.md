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
