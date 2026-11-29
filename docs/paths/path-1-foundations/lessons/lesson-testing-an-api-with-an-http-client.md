---
contentType: lesson
lessonId: lesson-testing-an-api-with-an-http-client
pathId: path-1
moduleId: module-api-basics
title: Testing an API with an HTTP client
objectives:
  - Writing requests in a `.http` file and running them from the editor
  - Testing success and failure cases for every endpoint
  - Reading status codes and response bodies critically
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Testing an API with an HTTP client

Module: [API basics](../modules/module-api-basics.md)

Before anyone else calls your API, you should call it yourself, including the cases that should fail. HTTP files make those checks repeatable and shareable.

## Key concepts

- Writing requests in a `.http` file and running them from the editor
- Testing success and failure cases for every endpoint
- Reading status codes and response bodies critically

## Try it

Write a `.http` file that calls every endpoint of your Notes API, including invalid input and a missing id. Commit it so a mentor can run the same checks.

## Common mistakes

- Testing only the happy path
- Checking the response body but not the status code

## Check your understanding

1. Why test failure cases?
2. What should a test of `POST /notes` check?

## Learn more from official sources

- [Use .http files (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/test/http-files)

Next: the module lab, [Notes API](../exercises/exercise-api-basics.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/testing-an-api-with-an-http-client>
