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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Colour contrast and testing

Module: [Accessibility fundamentals](../modules/module-accessibility-fundamentals.md)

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

Next: the module lab, [Make the notes page accessible](../exercises/exercise-accessibility-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/colour-contrast-and-testing>
