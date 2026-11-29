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
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: JavaScript

Module: [Front-end foundations](../modules/module-front-end-foundations.md)

_Where this fits: Your page has structure and style, but it cannot react yet. JavaScript makes it respond to what users do._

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

## In the real world

_Real products are simplified here to show the idea._

### Adding a note without reloading

The event listener runs when the form is submitted and updates the page directly.

```javascript
const form = document.querySelector("#note-form");
const list = document.querySelector("#notes");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const item = document.createElement("li");
  item.textContent = form.note.value; // textContent, never innerHTML
  list.append(item);
  form.reset();
});
```

**Try it yourself:**

1. Open your notes page in the browser (it needs the `#notes` list and `#note-form` from the HTML lesson).
2. Open developer tools with F12 and go to the Console tab.
3. Paste the code and press Enter, or add it in a `<script>` tag at the end of the page.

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

## Explore further

**Where JavaScript runs**

| Place | Engine or runtime | Used for |
| --- | --- | --- |
| Chrome, Edge | V8 | Web pages |
| Firefox | SpiderMonkey | Web pages |
| Safari | JavaScriptCore | Web pages |
| Servers and tools | Node.js, Deno, Bun | APIs, build tools, scripts |

**Words to search for:** DOM, event listener, ES modules, async and await, promise, TypeScript, npm, framework vs library.

**Further reading:**

- [JavaScript first steps (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting)
- [javascript.info: the modern JavaScript tutorial](https://javascript.info/)
- [TypeScript for JavaScript programmers](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)
- [Node.js: introduction](https://nodejs.org/learn/getting-started/introduction-to-nodejs)

Next: the module lab, [Notes page layout](../exercises/exercise-front-end-foundations.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/javascript>
