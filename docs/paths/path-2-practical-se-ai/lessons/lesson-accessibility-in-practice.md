---
contentType: lesson
lessonId: lesson-accessibility-in-practice
pathId: path-2
moduleId: module-react-with-typescript
title: Accessibility in practice
objectives:
  - 'Labels, errors and focus management in forms'
  - Accessible names and roles for custom components
  - Announcing dynamic changes with live regions
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Accessibility in practice

Module: [React with TypeScript](../modules/module-react-with-typescript.md)

_Where this fits: After calling apis & handling errors, this lesson moves to accessibility in practice so you can apply the previous concept with more depth and better engineering judgment._

Accessibility in a real app means forms, dialogs and dynamic updates work for keyboard and screen-reader users. It is also often a legal requirement.

## Key concepts

- Labels, errors and focus management in forms
- Accessible names and roles for custom components
- Announcing dynamic changes with live regions

## Diagram

**Accessibility In Practice.** Labels, errors and focus management in forms; Accessible names and roles for custom components

```mermaid
flowchart TD
form[Form control] --> label[Programmatic label and accessible name]
form --> hint[Instructions linked to control]
form --> validation[Inline validation message]
validation --> focus[Move focus to first invalid field]
status[Async status update] --> live[Announce through live region]
keyboard[Keyboard interaction] --> focusOrder[Visible, logical focus order]
label --> usable[Screen-reader and keyboard usable]
hint --> usable
focus --> usable
live --> usable
focusOrder --> usable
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

### Making form errors discoverable without a pointer

When booking details are invalid, each field has a programmatic label and its error is linked with `aria-describedby`; focus moves to an error summary or the first invalid field. A live status announces successful booking, and keyboard testing confirms focus remains visible and predictable.

## Try it

Test your booking flow with the keyboard and a screen reader. Fix focus after submitting, and make the success message announce itself.

## Common mistakes

- Clickable `div` elements with no keyboard support
- Moving focus unexpectedly or not at all

## Check your understanding

1. What is a live region for?
2. How should focus behave after a form is submitted?

## Learn more from official sources

- [Accessibility (MDN)](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [Accessibility fundamentals (W3C WAI)](https://www.w3.org/WAI/fundamentals/)

## Explore further

**Words to search for:** accessibility in practice, react with typescript, accessibility in practice best practices, accessibility in practice design patterns, accessibility in practice trade-offs, accessibility in practice implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [Booking front end](../exercises/exercise-react-with-typescript.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/accessibility-in-practice>
