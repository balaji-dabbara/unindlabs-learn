---
contentType: lesson
lessonId: lesson-keyboard-access
pathId: path-1
moduleId: module-accessibility-fundamentals
title: Keyboard access
objectives:
  - Focus order follows the page structure
  - Visible focus shows where you are
  - Real buttons and links work with the keyboard automatically
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Keyboard access

Module: [Accessibility fundamentals](../modules/module-accessibility-fundamentals.md)

_Where this fits: Labels tell screen readers what things are. Keyboard access makes sure people who do not use a mouse can reach and use every control._

Many people use a keyboard instead of a mouse. Every action on your page must work with Tab, Enter and Space.

## Key concepts

- Focus order follows the page structure
- Visible focus shows where you are
- Real buttons and links work with the keyboard automatically

## Diagram

**Moving through a page with the keyboard.** Tab moves focus through links, fields and buttons in page order, and Enter or Space activates them.

```mermaid
flowchart LR
  skip["Skip link"]
  nav["Navigation links"]
  title["Note title field"]
  body["Note text field"]
  add["Add button"]
  skip -->|"Tab"| nav -->|"Tab"| title -->|"Tab"| body -->|"Tab"| add
  add -.->|"Enter adds the note"| title
  class skip,nav,title,body client
  class add service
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

### Use a real button

A `div` with a click handler cannot be reached with Tab; a `button` works with Tab, Enter and Space for free.

```html
<!-- Not keyboard accessible -->
<div onclick="addNote()">Add</div>

<!-- Keyboard accessible -->
<button type="button" onclick="addNote()">Add</button>
```

**Try it yourself:**

1. Save the code as `index.html` in a new folder.
2. Open the file in your browser (double-click it, or drag it into a browser window).

## Try it

Use your page with only the keyboard. Write down anything you could not reach or see, and fix it.

## Common mistakes

- Clickable `div` elements that keyboards cannot reach
- Removing focus outlines for looks

## Check your understanding

1. Why do real buttons work better than clickable divs?
2. What is visible focus?

## Learn more from official sources

- [WCAG 2.2 quick reference (W3C)](https://www.w3.org/WAI/WCAG22/quickref/)

## Explore further

**Keys every interface should support**

| Key | Expected behaviour |
| --- | --- |
| Tab / Shift+Tab | Move to the next / previous control |
| Enter | Follow a link or press a button |
| Space | Press a button, tick a checkbox |
| Arrow keys | Move within tabs, menus and radio groups |
| Escape | Close a dialog or menu |

**Words to search for:** focus, tab order, focus indicator, skip link, keyboard trap, tabindex, roving tabindex.

**Further reading:**

- [Keyboard accessibility (WebAIM)](https://webaim.org/techniques/keyboard/)
- [ARIA Authoring Practices Guide: patterns (W3C)](https://www.w3.org/WAI/ARIA/apg/patterns/)
- [Focus (web.dev Learn Accessibility)](https://web.dev/learn/accessibility/focus)

Next: the module lab, [Make the notes page accessible](../exercises/exercise-accessibility-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/keyboard-access>
