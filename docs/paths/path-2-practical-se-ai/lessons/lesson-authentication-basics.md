---
contentType: lesson
lessonId: lesson-authentication-basics
pathId: path-2
moduleId: module-web-and-apis-with-asp-net-core
title: Authentication basics
objectives:
  - 'Cookies versus tokens, and when each fits'
  - Authorisation policies and roles
  - Using a proven identity provider instead of storing passwords yourself
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Authentication basics

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

_Where this fits: After real-time with signalr, this lesson moves to authentication basics so you can apply the previous concept with more depth and better engineering judgment._

Authentication proves who a user is; authorisation decides what they can do. Getting both right protects your users and your data.

## Key concepts

- Cookies versus tokens, and when each fits
- Authorisation policies and roles
- Using a proven identity provider instead of storing passwords yourself

## Diagram

**Authentication Basics.** Visual map for Authentication Basics: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nAuthentication Basics]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: Authentication basics

In web & apis with asp.net core, teams use authentication basics to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Protect the booking endpoint so only signed-in users can book, and only organisers can create events. Prove both rules with tests that expect 401 and 403.

## Common mistakes

- Writing your own password storage
- Checking permissions only in the user interface

## Check your understanding

1. What is the difference between 401 and 403?
2. Why use an identity provider?

## Learn more from official sources

- [Authentication in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

## Explore further

**Words to search for:** authentication basics, web & apis with asp.net core, authentication basics best practices, authentication basics design patterns, authentication basics trade-offs, authentication basics implementation checklist.

**Further reading:**

- [MDN Web Docs](https://developer.mozilla.org/en-US/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [Azure AI Search documentation](https://learn.microsoft.com/en-us/azure/search/)

Next: the module lab, [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/authentication-basics>
