---
contentType: lesson
lessonId: lesson-track-a-android-with-kotlin-and-jetpack-compose
pathId: path-2
moduleId: module-introduction-to-platforms
title: 'Track A: Android with Kotlin & Jetpack Compose'
objectives:
  - Kotlin basics for C# developers
  - Composable functions and state
  - Calling an API and handling no network
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Track A: Android with Kotlin & Jetpack Compose

Module: [Introduction to platforms](../modules/module-introduction-to-platforms.md)

_Where this fits: This module begins with track a: android with kotlin & jetpack compose, setting the foundation for everything that follows in introduction to platforms. Focus on understanding the reasoning first, then map each idea to your project work._

Android apps are built in Kotlin, and Jetpack Compose is the modern way to build their interfaces. This track gives you a first real Android build.

## Key concepts

- Kotlin basics for C# developers
- Composable functions and state
- Calling an API and handling no network

## Diagram

**Track A Android With Kotlin And Jetpack Compose.** Kotlin basics for C# developers; Composable functions and state

```mermaid
stateDiagram-v2
[*] --> Loading
Loading --> Content: API returns data
Loading --> Empty: API returns no records
Loading --> Error: network fails
Content --> Loading: refresh
Empty --> Loading: retry or change filter
Error --> Loading: retry
Content --> Content: Compose recomposes after state changes
Content --> [*]
```

## In the real world

_Real products are simplified here to show the idea._

### Rendering event search results in Compose

A Kotlin screen observes a state holder with loading, content and error states while an `IO` coroutine calls the events API. Compose redraws when state changes; the network request does not block the main thread, and the empty result has its own message rather than appearing as a failed load.

## Try it

Build a Compose screen that lists events from your API, with loading and error states, and run it on an emulator.

## Common mistakes

- Blocking the main thread with network calls
- Ignoring different screen sizes

## Check your understanding

1. How is a composable like a React component?
2. Why must network calls run off the main thread?

## Learn more from official sources

- [Jetpack Compose (Android Developers)](https://developer.android.com/compose)
- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)

## Explore further

**Words to search for:** track a: android with kotlin & jetpack compose, introduction to platforms, track a: android with kotlin & jetpack compose best practices, track a: android with kotlin & jetpack compose design patterns, track a: android with kotlin & jetpack compose trade-offs, track a: android with kotlin & jetpack compose implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)

Next: the module lab, [First build on your track](../exercises/exercise-introduction-to-platforms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/track-a-android-with-kotlin-and-jetpack-compose>
