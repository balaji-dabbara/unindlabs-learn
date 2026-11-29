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

_Where this fits: After building an ASP.NET Core API, distinguish who is signed in from what that identity is permitted to do._

Authentication proves who a user is; authorisation decides what they can do. Getting both right protects your users and your data.

## Key concepts

- Cookies versus tokens, and when each fits
- Authorisation policies and roles
- Using a proven identity provider instead of storing passwords yourself

## Diagram

**Authentication Basics.** Cookies versus tokens, and when each fits; Authorisation policies and roles

```mermaid
sequenceDiagram
actor User
participant App
participant IdP as Identity provider
participant API
User->>App: Start sign-in
App->>IdP: OIDC authorization request
IdP-->>App: Signed token or secure session
App->>API: Request with credential
API->>API: Validate issuer, audience and signature
API->>API: Apply role or policy authorization
API-->>App: Resource or 403 Forbidden
Note over App,IdP: App does not store user passwords
```

## In the real world

_Real products are simplified here to show the idea._

### Separating sign-in from permission checks

A signed-in attendee can create a booking for their own account, while an organiser policy is required to publish an event. Tests expect `401` when no identity is supplied, `403` for a signed-in attendee attempting organiser work, and no access to another attendee's booking.

## Try it

Protect the booking endpoint so only signed-in users can book, only organisers can create events, and each user can access only their own bookings. Prove unauthenticated, forbidden-role and cross-user attempts with tests that expect the correct response and no data leakage.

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
