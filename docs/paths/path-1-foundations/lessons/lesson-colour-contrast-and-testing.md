---
contentType: lesson
lessonId: lesson-colour-contrast-and-testing
pathId: path-1
moduleId: module-accessibility-fundamentals
title: Colour contrast and testing
objectives:
  - Contrast ratios for normal and large text
  - Using icons or text as well as colour
  - Testing with Lighthouse and by hand
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Colour contrast and testing

Module: [Accessibility fundamentals](../modules/module-accessibility-fundamentals.md)

_Where this fits: With structure and keyboard access in place, the last checks are visual contrast and testing the whole page with tools and by hand._

Text must have enough contrast to be readable, and information must not rely on colour alone. Automated checks catch many problems quickly.

## Key concepts

- Contrast ratios for normal and large text
- Using icons or text as well as colour
- Testing with Lighthouse and by hand

## Diagram

**Testing accessibility.** Combine automated checks with hand testing: tools catch many issues, but not all of them.

```mermaid
flowchart LR
  page["Your page"]
  auto["Automated check<br/>Lighthouse"]
  manual["Manual check<br/>keyboard and screen reader"]
  contrast["Contrast check"]
  fix["Fix issues"]
  report(["Before and after results"])
  page --> auto --> fix
  page --> manual --> fix
  page --> contrast --> fix
  fix --> report
  class page client
  class auto,manual,contrast service
  class fix queue
  class report user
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

### Accessibility laws

Many governments, including India for public sector websites, require digital services to meet the WCAG accessibility guidelines, so accessibility is a requirement as well as good practice.

### Visible focus in CSS

Never remove focus outlines; style them instead.

```css
button:focus-visible {
  outline: 3px solid #f26a21;
  outline-offset: 2px;
}
```

**Try it yourself:**

1. Put the CSS inside a `<style>` tag in the `<head>` of your `index.html`, or in a `styles.css` file linked with `<link rel="stylesheet" href="styles.css">`.
2. Reload the page, then resize the window (or use device mode in developer tools) to see the effect.

## Try it

Run Lighthouse’s accessibility check on your page, fix every issue and record the score before and after.

## Common mistakes

- Light grey text on white
- Trusting automated tools to catch everything

## Check your understanding

1. Why must information not rely on colour alone?
2. What can automated checks miss?

## Learn more from official sources

- [WCAG 2.2 quick reference (W3C)](https://www.w3.org/WAI/WCAG22/quickref/)

## Explore further

**WCAG contrast targets**

| Text | Level AA | Level AAA |
| --- | --- | --- |
| Normal text | 4.5 : 1 | 7 : 1 |
| Large text (about 24px, or 19px bold) | 3 : 1 | 4.5 : 1 |
| Icons and borders of controls | 3 : 1 | Not specified |

**Words to search for:** contrast ratio, WCAG AA and AAA, colour blindness, automated accessibility testing, axe, screen reader testing, NVDA, VoiceOver.

**Further reading:**

- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/)
- [axe DevTools browser extension (Deque)](https://www.deque.com/axe/devtools/)
- [Easy checks: a first review of accessibility (W3C WAI)](https://www.w3.org/WAI/test-evaluate/preliminary/)
- [NVDA screen reader](https://www.nvaccess.org/download/)

Next: the module lab, [Make the notes page accessible](../exercises/exercise-accessibility-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/colour-contrast-and-testing>
