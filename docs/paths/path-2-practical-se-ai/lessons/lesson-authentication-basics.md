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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Authentication basics

Module: [Web & APIs with ASP.NET Core](../modules/module-web-and-apis-with-asp-net-core.md)

Authentication proves who a user is; authorisation decides what they can do. Getting both right protects your users and your data.

## Key concepts

- Cookies versus tokens, and when each fits
- Authorisation policies and roles
- Using a proven identity provider instead of storing passwords yourself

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

Next: the module lab, [Event booking API](../exercises/exercise-web-and-apis-with-asp-net-core.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/authentication-basics>
