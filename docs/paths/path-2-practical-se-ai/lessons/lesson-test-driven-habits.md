---
contentType: lesson
lessonId: lesson-test-driven-habits
pathId: path-2
moduleId: module-testing-and-quality
title: Test-driven habits
objectives:
  - 'Red, green, refactor'
  - Writing the smallest test that fails for the right reason
  - Using tests to drive simple design
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Test-driven habits

Module: [Testing & quality](../modules/module-testing-and-quality.md)

_Where this fits: After linting & formatting, this lesson moves to test-driven habits so you can apply the previous concept with more depth and better engineering judgment._

Writing a failing test first clarifies what you are building and gives you a safety net as you go. Even if you do not always work test-first, the habit improves design.

## Key concepts

- Red, green, refactor
- Writing the smallest test that fails for the right reason
- Using tests to drive simple design

## Diagram

**Test Driven Habits.** Red, green, refactor; Writing the smallest test that fails for the right reason

```mermaid
stateDiagram-v2
[*] --> Red: write a failing behaviour test
Red --> Green: implement the smallest change
Green --> Refactor: improve structure
Refactor --> Green: keep tests passing
Refactor --> Red: add next behaviour
Green --> [*]: when acceptance criteria are met
```

## In the real world

_Real products are simplified here to show the idea._

### Driving the full-event rule test-first

The first test submits a booking when capacity is zero and expects a conflict; it fails because the endpoint currently accepts the request. The smallest rule change makes it pass, then a refactor moves the check into the booking operation while the test remains green.

## Try it

Build one new booking rule test-first and commit after each red, green and refactor step so the history shows the cycle.

## Common mistakes

- Writing tests after the fact that just mirror the code
- Skipping the refactor step

## Check your understanding

1. What are the three steps of the TDD cycle?
2. Why must a new test fail first?

## Learn more from official sources

- [Testing in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/testing/)
- [The C4 model](https://c4model.com/)

## Explore further

**Words to search for:** test-driven habits, testing & quality, test-driven habits best practices, test-driven habits design patterns, test-driven habits trade-offs, test-driven habits implementation checklist.

**Further reading:**

- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)
- [Architecture Decision Records](https://adr.github.io/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Test the API](../exercises/exercise-testing-and-quality.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/test-driven-habits>
