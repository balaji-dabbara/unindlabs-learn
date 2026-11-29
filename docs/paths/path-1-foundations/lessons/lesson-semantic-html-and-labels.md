---
contentType: lesson
lessonId: lesson-semantic-html-and-labels
pathId: path-1
moduleId: module-accessibility-fundamentals
title: Semantic HTML and labels
objectives:
  - Every form field needs a `<label>`
  - Buttons and links need meaningful text
  - Images need `alt` text that describes their purpose
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Semantic HTML and labels

Module: [Accessibility fundamentals](../modules/module-accessibility-fundamentals.md)

_Where this fits: Your notes page works end to end. Now you make sure it works for everyone, starting with the labels and structure that assistive tools rely on._

Screen readers and other assistive tools rely on semantic HTML and labels to tell users what each part of a page is.

## Key concepts

- Every form field needs a `<label>`
- Buttons and links need meaningful text
- Images need `alt` text that describes their purpose

## Diagram

**What a screen reader hears.** Labels and semantic elements give each part of the page a name and role that assistive tools can announce.

```mermaid
flowchart LR
  field["input with a label"]
  button["button: Add note"]
  image["img with alt text"]
  reader{{"Screen reader"}}
  hears(["Note title, edit text.<br/>Add note, button.<br/>Logo, Unind Labs"])
  field --> reader
  button --> reader
  image --> reader
  reader --> hears
  class field,button,image client
  class reader agent
  class hears user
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

### A labelled field and a meaningful button

Screen readers announce the label and the button text.

```html
<label for="email">Email address</label>
<input id="email" type="email" autocomplete="email">

<button type="submit">Create account</button>
<img src="logo.svg" alt="Unind Labs">
```

**Try it yourself:**

1. Save the code as `index.html` in a new folder.
2. Open the file in your browser (double-click it, or drag it into a browser window).

## Try it

Check every field, button, link and image on your page and fix any that lack a label, meaningful text or alt text.

## Common mistakes

- Placeholder text instead of labels
- Links that only say ‘click here’

## Check your understanding

1. How does a screen reader know what a field is for?
2. What makes link text meaningful?

## Learn more from official sources

- [Accessibility fundamentals (W3C WAI)](https://www.w3.org/WAI/fundamentals/)
- [Accessibility (MDN)](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## Explore further

**Common fixes for accessible markup**

| Problem | Fix |
| --- | --- |
| Input with only a placeholder | Add a `<label for>` linked to the input |
| Clickable `<div>` | Use a `<button>` |
| Image with no description | Add `alt` text (or `alt=""` if decorative) |
| Headings chosen by size | Use `<h1>`–`<h6>` in order |

**Words to search for:** accessibility (a11y), screen reader, accessible name, ARIA, landmark, form label, alt text, WCAG.

**Further reading:**

- [HTML: a good basis for accessibility (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML)
- [Labeling controls (W3C WAI tutorial)](https://www.w3.org/WAI/tutorials/forms/labels/)
- [Learn accessibility (web.dev)](https://web.dev/learn/accessibility)

Next: the module lab, [Make the notes page accessible](../exercises/exercise-accessibility-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/semantic-html-and-labels>
