---
contentType: lesson
lessonId: lesson-track-b-ios-with-swift-and-swiftui-needs-a-mac
pathId: path-2
moduleId: module-introduction-to-platforms
title: 'Track B: iOS with Swift & SwiftUI (needs a Mac)'
objectives:
  - Swift basics for C# developers
  - SwiftUI views and state
  - Calling an API with `async`/`await`
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Track B: iOS with Swift & SwiftUI (needs a Mac)

Module: [Introduction to platforms](../modules/module-introduction-to-platforms.md)

_Where this fits: After track a: android with kotlin & jetpack compose, this lesson moves to track b: ios with swift & swiftui (needs a mac) so you can apply the previous concept with more depth and better engineering judgment._

iOS apps are built in Swift, and SwiftUI builds their interfaces declaratively. This track needs a Mac with Xcode.

## Key concepts

- Swift basics for C# developers
- SwiftUI views and state
- Calling an API with `async`/`await`

## Diagram

**Track B Ios With Swift And Swiftui Needs A Mac.** Swift basics for C# developers; SwiftUI views and state

```mermaid
sequenceDiagram
actor User
participant View as SwiftUI View
participant Model as @State or observable model
participant API
User->>View: Tap refresh
View->>Model: Update loading state
Model-->>View: Re-render loading indicator
Model->>API: async/await request
alt response succeeds
  API-->>Model: Decoded model
  Model-->>View: Render content
else request fails
  API-->>Model: Error
  Model-->>View: Render recoverable error
end
```

## In the real world

_Real products are simplified here to show the idea._

### Representing an asynchronous API load in SwiftUI

A SwiftUI view starts an `async` event request, exposes loading state while it awaits the response, and renders either decoded events or a recoverable error. A task cancellation or view disappearance should not leave a stale result overwriting a newer search.

## Try it

Build a SwiftUI view that lists events from your API, with loading and error states, and run it in the simulator.

## Common mistakes

- Updating the interface from a background thread
- Hard-coding sizes instead of using layout

## Check your understanding

1. What does `@State` do in SwiftUI?
2. Why do iOS builds need a Mac?

## Learn more from official sources

- [SwiftUI (Apple Developer)](https://developer.apple.com/swiftui/)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

## Explore further

**Words to search for:** track b: ios with swift & swiftui (needs a mac), introduction to platforms, track b: ios with swift & swiftui (needs a mac) best practices, track b: ios with swift & swiftui (needs a mac) design patterns, track b: ios with swift & swiftui (needs a mac) trade-offs, track b: ios with swift & swiftui (needs a mac) implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [First build on your track](../exercises/exercise-introduction-to-platforms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/track-b-ios-with-swift-and-swiftui-needs-a-mac>
