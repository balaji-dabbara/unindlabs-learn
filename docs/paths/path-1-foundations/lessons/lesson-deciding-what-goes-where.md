---
contentType: lesson
lessonId: lesson-deciding-what-goes-where
pathId: path-1
moduleId: module-designing-a-small-app
title: Deciding what goes where
objectives:
  - 'Never trust the client: validate and enforce rules on the server'
  - 'Keep business rules in one place, usually the API'
  - Let the database protect its data with keys and constraints
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Deciding what goes where

Module: [Designing a small app](../modules/module-designing-a-small-app.md)

Deciding which logic lives in the browser, the API or the database affects security, speed and maintainability. Simple rules of thumb get you a long way.

## Key concepts

- Never trust the client: validate and enforce rules on the server
- Keep business rules in one place, usually the API
- Let the database protect its data with keys and constraints

## Try it

For your milestone project, list five rules (for example, ‘a task title cannot be empty’) and decide where each one is enforced. Explain your choice for each.

## Common mistakes

- Validating only in the browser, which anyone can bypass
- Spreading the same rule across three places that drift apart

## Check your understanding

1. Why must the server validate even if the browser does?
2. What can a database constraint guarantee?

## Learn more from official sources

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [One-page design note](../exercises/exercise-designing-a-small-app.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/deciding-what-goes-where>
