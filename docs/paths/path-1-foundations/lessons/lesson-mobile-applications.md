---
contentType: lesson
lessonId: lesson-mobile-applications
pathId: path-1
moduleId: module-types-of-applications
title: Mobile applications
objectives:
  - Native apps use platform languages such as Kotlin for Android and Swift for iOS
  - Cross-platform tools such as .NET MAUI share code across devices
  - Mobile apps usually call the same backend APIs as web apps
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Mobile applications

Module: [Types of applications](../modules/module-types-of-applications.md)

_Where this fits: Web apps run in a browser; mobile apps are installed on the phone itself. This lesson shows what that gives you, and why they still share a backend with the web app._

Mobile applications are installed on phones and tablets. They can use device features such as the camera, location and notifications, and can work offline.

## Key concepts

- Native apps use platform languages such as Kotlin for Android and Swift for iOS
- Cross-platform tools such as .NET MAUI share code across devices
- Mobile apps usually call the same backend APIs as web apps

## Diagram

**A mobile app and its backend.** A mobile app is installed on the device and can use its features, but usually shares the same backend API as the web app.

```mermaid
flowchart LR
  phone["Mobile app<br/>installed on phone"]
  device["Device features<br/>camera, GPS, notifications"]
  web["Web app"]
  api["Shared backend API"]
  db[("Database")]
  phone --- device
  phone -->|"HTTPS"| api
  web -->|"HTTPS"| api
  api --> db
  class phone,web client
  class device external
  class api service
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

### PhonePe and Google Pay

UPI apps use the camera to scan QR codes, send notifications when money arrives and can lock with your fingerprint. Those device features are why they are mobile apps first.

### Instagram on Android and iOS

The same account works on an Android phone, an iPhone and the website, because all three apps call the same backend APIs.

## Try it

Choose a mobile app you use and list three device features it uses that a website could not easily use.

## Common mistakes

- Ignoring slow or missing network connections
- Assuming every user has the latest phone

## Check your understanding

1. Name one advantage of a mobile app over a web app.
2. Why do mobile and web apps often share one backend?

## Learn more from official sources

- [What is .NET MAUI? (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/maui/what-is-maui)
- [Jetpack Compose (Android Developers)](https://developer.android.com/compose)

## Explore further

**Ways to build a mobile app**

| Approach | Languages and tools | Trade-off |
| --- | --- | --- |
| Native Android | Kotlin with Jetpack Compose | Best Android experience, one platform |
| Native iOS | Swift with SwiftUI | Best iPhone experience, one platform |
| Cross-platform | .NET MAUI (C#), Flutter (Dart), React Native (JavaScript) | One code base for both, sometimes less native |
| Mobile web or PWA | HTML, CSS, JavaScript | No app store, fewer device features |

**Words to search for:** native app, cross-platform, app store review, push notification, offline-first, Kotlin, Swift, mobile back end.

**Further reading:**

- [Get started with Android development](https://developer.android.com/get-started/overview)
- [SwiftUI (Apple Developer)](https://developer.apple.com/swiftui/)
- [Flutter documentation](https://docs.flutter.dev/)
- [React Native: introduction](https://reactnative.dev/docs/getting-started)

Next: the module lab, [Classify real software](../exercises/exercise-types-of-applications.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/mobile-applications>
