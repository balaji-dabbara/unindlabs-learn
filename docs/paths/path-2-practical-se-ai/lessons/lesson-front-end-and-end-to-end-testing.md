---
contentType: lesson
lessonId: lesson-front-end-and-end-to-end-testing
pathId: path-2
moduleId: module-testing-and-quality
title: Front-end and end-to-end testing
objectives:
  - Component tests use user-visible roles and interactions rather than implementation details
  - End-to-end tests exercise a real browser journey across the client and API
  - 'Use isolated test data, deterministic setup and a focused negative path to keep checks reliable'
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Front-end and end-to-end testing

Module: [Testing & quality](../modules/module-testing-and-quality.md)

_Where this fits: After test-driven habits for backend rules, apply the same feedback loop to the interface and then verify the complete booking journey in a browser._

Front-end tests verify the behaviour people use, from accessible components to complete browser journeys. A small layered suite catches regressions without making every check slow or brittle.

## Key concepts

- Component tests use user-visible roles and interactions rather than implementation details
- End-to-end tests exercise a real browser journey across the client and API
- Use isolated test data, deterministic setup and a focused negative path to keep checks reliable

## Diagram

**Front-end and End-to-end Testing.** Component-level user behaviour and complete browser journeys both run as required pull request checks

```mermaid
flowchart TD
logic[Fast unit tests: domain rules] --> component[Component tests: accessible controls and UI states]
component --> browser[Browser end-to-end: client to API booking journey]
browser --> report[Visible test result and trace]
fixtures[Isolated repeatable test data] --> component
fixtures --> browser
pipeline[Pull request workflow] --> logic
pipeline --> component
pipeline --> browser
browser -->|failure| block[Required check blocks merge]
report -->|pass| merge[Reviewed change can merge]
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

### Testing a booking journey

A component test checks that an accessible booking form announces a server-side validation message. A Playwright test then books an available event through the browser and confirms that a second request for a full event shows a clear error.

## Try it

Test a booking form for required fields and server validation, then automate a browser journey that signs in, books one available event and verifies the confirmation. Add one negative case, such as a full event or forbidden booking, and run the suite in CI.

## Common mistakes

- Asserting internal component state instead of the accessible behaviour a user experiences
- Sharing mutable test records or depending on test order, which makes browser tests flaky

## Check your understanding

1. Which behaviours belong in a component test and which require an end-to-end browser test?
2. How do isolated data and stable selectors reduce flaky tests?

## Learn more from official sources

- [Testing Library guiding principles](https://testing-library.com/docs/guiding-principles/)
- [Playwright documentation](https://playwright.dev/docs/intro)

## Explore further

**Words to search for:** React component testing, Testing Library user-centric queries, Playwright browser automation, end-to-end test isolation, accessibility assertions in tests, test pyramid and test portfolio.

**Further reading:**

- [Vitest guide for testing](https://vitest.dev/guide/)
- [Playwright best practices](https://playwright.dev/docs/best-practices)
- [W3C accessibility testing overview](https://www.w3.org/WAI/test-evaluate/)

Next: the module lab, [Test the API](../exercises/exercise-testing-and-quality.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/front-end-and-end-to-end-testing>
