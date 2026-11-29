---
contentType: lesson
lessonId: lesson-calling-your-api-from-the-browser
pathId: path-1
moduleId: module-front-end-essentials
title: Calling your API from the browser
objectives:
  - '`fetch` with `async` and `await`, and reading JSON responses'
  - 'Showing loading, empty and error states'
  - Cross-origin requests (CORS) and why the browser blocks some calls
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Calling your API from the browser

Module: [Front-end essentials](../modules/module-front-end-essentials.md)

The browser calls your API with `fetch` and shows the result. Handling loading and errors well is what makes an app feel reliable.

## Key concepts

- `fetch` with `async` and `await`, and reading JSON responses
- Showing loading, empty and error states
- Cross-origin requests (CORS) and why the browser blocks some calls

## Try it

Connect your page to your Notes API: load notes on start, add a note with a form, and show a clear message if the API is down. Stop the API and check the message appears.

## Common mistakes

- Not checking `response.ok`, so errors look like success
- Leaving the user staring at a blank page while data loads

## Check your understanding

1. Why check `response.ok`?
2. What is CORS for?

## Learn more from official sources

- [Using the Fetch API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

Next: the module lab, [Notes web page](../exercises/exercise-front-end-essentials.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/calling-your-api-from-the-browser>
