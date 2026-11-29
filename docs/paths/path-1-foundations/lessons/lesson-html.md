---
contentType: lesson
lessonId: lesson-html
pathId: path-1
moduleId: module-front-end-foundations
title: HTML
objectives:
  - 'Elements and attributes, such as `<a href>`'
  - 'Semantic elements: `header`, `main`, `nav`, `form`, `button`'
  - Headings in order from `h1` downwards
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: HTML

Module: [Front-end foundations](../modules/module-front-end-foundations.md)

_Where this fits: Milestone 3 gave your data an API. Milestone 4 gives it a face: a web page people can use, starting with the HTML that structures it._

HTML gives a web page its structure: headings, paragraphs, lists, forms and buttons. Semantic HTML also makes pages accessible and easier to style.

## Key concepts

- Elements and attributes, such as `<a href>`
- Semantic elements: `header`, `main`, `nav`, `form`, `button`
- Headings in order from `h1` downwards

## Diagram

**The structure of a page.** Semantic HTML describes what each part of the page is, which helps browsers, screen readers and styles.

```mermaid
flowchart TB
  html["html"]
  header["header<br/>site title"]
  main["main"]
  h1["h1: My notes"]
  ul["ul: list of notes"]
  form["form"]
  label["label + input"]
  button["button: Add"]
  html --> header
  html --> main
  main --> h1
  main --> ul
  main --> form
  form --> label
  form --> button
  class html service
  class header,main,form client
  class h1,ul,label,button data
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

### A semantic page

Semantic elements say what each part is, which helps screen readers and search engines.

```html
<header>
  <h1>My notes</h1>
</header>
<main>
  <ul id="notes"></ul>
  <form id="note-form">
    <label for="note">New note</label>
    <input id="note" name="note" required>
    <button type="submit">Add</button>
  </form>
</main>
```

**Try it yourself:**

1. Save the code as `index.html` in a new folder.
2. Open the file in your browser (double-click it, or drag it into a browser window).

## Try it

Build a notes page with a header, a main section containing a list of notes and a form with a label, input and button.

## Common mistakes

- Using `div` for everything, including buttons
- Skipping heading levels

## Check your understanding

1. Why use semantic elements?
2. What is an attribute?

## Learn more from official sources

- [HTML (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [Structuring content with HTML (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)

## Explore further

**Semantic elements and what they are for**

| Element | Use for |
| --- | --- |
| `<header>` and `<footer>` | Site or section header and footer |
| `<nav>` | A group of navigation links |
| `<main>` | The main content, once per page |
| `<article>` and `<section>` | Self-contained content; a themed group |
| `<button>` | Something you click to do an action |
| `<a href>` | Something you click to go somewhere |

**Words to search for:** element, attribute, semantic HTML, document outline, form, DOM, HTML validator.

**Further reading:**

- [HTML elements reference (MDN)](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)
- [Learn HTML (web.dev)](https://web.dev/learn/html)
- [W3C Markup Validation Service](https://validator.w3.org/)

Next: the module lab, [Notes page layout](../exercises/exercise-front-end-foundations.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/html>
