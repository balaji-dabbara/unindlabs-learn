---
contentType: lesson
lessonId: lesson-authentication-vs-authorisation
pathId: path-1
moduleId: module-security-awareness
title: Authentication vs authorisation
objectives:
  - 'Authentication: signing in with a password or account'
  - 'Authorisation: roles and permissions, such as ‘only owners can delete’'
  - Check authorisation on the server for every request
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Authentication vs authorisation

Module: [Security awareness](../modules/module-security-awareness.md)

_Where this fits: Your application is built, documented and tested by a team. Milestone 6 gets it ready to ship, and the first step is security, starting with who users are and what they may do._

Authentication proves who someone is; authorisation decides what they are allowed to do. Mixing them up is a common cause of security bugs.

## Key concepts

- Authentication: signing in with a password or account
- Authorisation: roles and permissions, such as ‘only owners can delete’
- Check authorisation on the server for every request

## Diagram

**Authentication, then authorisation.** Authentication asks who you are. Authorisation then asks whether you are allowed to do this particular thing.

```mermaid
sequenceDiagram
  actor User
  participant App
  participant API
  User->>App: signs in
  App->>API: who is this? (authentication)
  API-->>App: Asha, role student
  User->>App: delete task 7
  App->>API: DELETE /tasks/7 as Asha
  API->>API: does Asha own task 7? (authorisation)
  API-->>App: 403 Forbidden, not the owner
```

## In the real world

_Real products are simplified here to show the idea._

### Signing in with Google or Microsoft

“Sign in with Google” is authentication: it proves who you are. Whether you can then delete a shared document is authorisation, decided by the app using your role.

### Authorisation in ASP.NET Core

Only signed-in users can call this endpoint, and only admins can delete.

```csharp
app.MapGet("/api/tasks", GetTasks).RequireAuthorization();
app.MapDelete("/api/tasks/{id}", DeleteTask)
   .RequireAuthorization(policy => policy.RequireRole("admin"));
```

**Try it yourself:**

1. Read this one rather than run it: protecting endpoints needs a sign-in method (an identity provider) configured first, which you set up in Path 2.
2. Notice the two levels: the first endpoint needs any signed-in user (authentication); the second also needs the admin role (authorisation).
3. In the Security awareness lab, write the same rules for your own Task Tracker in plain language.

## Try it

For your task tracker, write who can create, edit and delete tasks, and say which checks are authentication and which are authorisation.

## Common mistakes

- Hiding a button and assuming the action is protected
- Storing passwords yourself instead of using a proven provider

## Check your understanding

1. What is the difference between authentication and authorisation?
2. Why is hiding a button not enough?

## Learn more from official sources

- [Authentication vs authorisation (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization)

## Explore further

**Sign-in services and standards**

| Service | From | Standard |
| --- | --- | --- |
| Microsoft Entra ID | Microsoft | OpenID Connect, OAuth 2.0 |
| Amazon Cognito | AWS | OpenID Connect, OAuth 2.0 |
| Firebase Authentication | Google | OpenID Connect |
| Auth0 | Okta | OpenID Connect, OAuth 2.0 |

**Words to search for:** authentication (AuthN), authorisation (AuthZ), OAuth 2.0, OpenID Connect, JWT, session cookie, role-based access control, multi-factor authentication.

**Further reading:**

- [Authentication Cheat Sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Authorization Cheat Sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [Overview of ASP.NET Core authentication (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/)
- [Introduction to JSON Web Tokens (jwt.io)](https://www.jwt.io/introduction)

Next: the module lab, [Secure the task tracker](../exercises/exercise-security-awareness.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/authentication-vs-authorisation>
