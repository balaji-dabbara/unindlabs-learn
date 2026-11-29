---
contentType: lesson
lessonId: lesson-javascript
pathId: path-1
moduleId: module-front-end-foundations
title: JavaScript
objectives:
  - '`const` and `let`, functions and arrays'
  - Selecting elements and handling events such as `click` and `submit`
  - Updating the page by changing the DOM
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: JavaScript

Module: [Front-end foundations](../modules/module-front-end-foundations.md)

JavaScript makes pages interactive. You already know programming from C#, so this lesson focuses on what is different in the browser.

## Key concepts

- `const` and `let`, functions and arrays
- Selecting elements and handling events such as `click` and `submit`
- Updating the page by changing the DOM

## Diagram

**JavaScript reacting to a user.** An event listener runs a function when the user acts, and the function updates the page through the DOM.

```mermaid
sequenceDiagram
  actor User
  participant Page as Page (DOM)
  participant JS as JavaScript
  User->>Page: clicks Add
  Page->>JS: submit event
  JS->>JS: read the input value
  JS->>Page: create a new list item
  Page-->>User: note appears without reloading
```

## Try it

Make the form add a note to the list without reloading the page, and show a live count of notes.

## Common mistakes

- Using `var` and getting scope bugs
- Building HTML from user input with `innerHTML`, which allows script injection

## Check your understanding

1. What is the DOM?
2. Why prefer `textContent` over `innerHTML` for user input?

## Learn more from official sources

- [JavaScript (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [JavaScript Guide (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

Next: the module lab, [Notes page layout](../exercises/exercise-front-end-foundations.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/javascript>
