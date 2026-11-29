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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Authentication vs authorisation

Module: [Security awareness](../modules/module-security-awareness.md)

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

Next: the module lab, [Secure the task tracker](../exercises/exercise-security-awareness.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/authentication-vs-authorisation>
