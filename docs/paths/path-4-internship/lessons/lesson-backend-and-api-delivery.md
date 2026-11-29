---
contentType: lesson
lessonId: lesson-backend-and-api-delivery
pathId: path-4
moduleId: module-feature-engineering
title: Backend and API delivery
objectives:
  - Backwards-compatible API changes
  - Safe database changes on live data
  - Validating behaviour with tests and logs
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Backend and API delivery

Module: [Feature engineering](../modules/module-feature-engineering.md)

Delivering back-end changes in a live product means respecting existing contracts, data and users while adding something new.

## Key concepts

- Backwards-compatible API changes
- Safe database changes on live data
- Validating behaviour with tests and logs

## Try it

Deliver a back-end slice of a customer feature that adds to an API without breaking existing clients, with tests covering old and new behaviour.

## Common mistakes

- Renaming fields that clients depend on
- Migrations that lock busy tables

## Check your understanding

1. What makes an API change backwards compatible?
2. How do you change a busy table safely?

## Learn more from official sources

- [Create web APIs with ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/web-api/)

Next: the module lab, [Feature slice](../exercises/exercise-feature-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/internship/lessons/backend-and-api-delivery>
