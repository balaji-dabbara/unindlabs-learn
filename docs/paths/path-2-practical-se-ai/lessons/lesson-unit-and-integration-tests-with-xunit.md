---
contentType: lesson
lessonId: lesson-unit-and-integration-tests-with-xunit
pathId: path-2
moduleId: module-testing-and-quality
title: Unit & integration tests with xUnit
objectives:
  - 'Arrange, act, assert, and one behaviour per test'
  - Integration tests with `WebApplicationFactory` and a real test database
  - Test names that describe behaviour
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Unit & integration tests with xUnit

Module: [Testing & quality](../modules/module-testing-and-quality.md)

Unit tests check small pieces of logic quickly; integration tests check that pieces work together. You need both to change code with confidence.

## Key concepts

- Arrange, act, assert, and one behaviour per test
- Integration tests with `WebApplicationFactory` and a real test database
- Test names that describe behaviour

## Try it

Write unit tests for booking rules and integration tests that call the API end to end against a test database.

## Common mistakes

- Tests that depend on each other or on test order
- Mocking so much that the test proves nothing

## Check your understanding

1. What is the difference between a unit and an integration test?
2. Why should tests be independent?

## Learn more from official sources

- [Testing in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/)
- [Integration tests in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests)

Next: the module lab, [Test the API](../exercises/exercise-testing-and-quality.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/unit-and-integration-tests-with-xunit>
