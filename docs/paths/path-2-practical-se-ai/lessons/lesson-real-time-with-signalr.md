---
contentType: lesson
lessonId: lesson-real-time-with-signalr
pathId: path-2
moduleId: module-web-and-apis-with-asp-net-core
title: Real-time with SignalR
objectives:
  - 'Hubs, clients and groups'
  - When real time is worth it versus polling
  - Handling reconnects and scaling out
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Real-time with SignalR

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

SignalR pushes updates from the server to clients instantly, for features such as live seat counts, chat and notifications.

## Key concepts

- Hubs, clients and groups
- When real time is worth it versus polling
- Handling reconnects and scaling out

## Try it

Add a SignalR hub that pushes the remaining seat count to every client viewing an event whenever a booking is made.

## Common mistakes

- Pushing every change to every client
- Forgetting that clients reconnect and may miss messages

## Check your understanding

1. What is a SignalR group for?
2. When is polling good enough?

## Learn more from official sources

- [Introduction to SignalR (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/signalr/introduction)

Next: the module lab, [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/real-time-with-signalr>
