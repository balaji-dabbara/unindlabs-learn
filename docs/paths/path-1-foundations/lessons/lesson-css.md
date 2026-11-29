---
contentType: lesson
lessonId: lesson-css
pathId: path-1
moduleId: module-front-end-foundations
title: CSS
objectives:
  - 'Selectors, properties and the cascade'
  - 'The box model: content, padding, border and margin'
  - Flexbox for layout and media queries for different screen sizes
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: CSS

Module: [Front-end foundations](../modules/module-front-end-foundations.md)

_Where this fits: HTML gives the page its structure. CSS gives it its look, and makes it work on phones as well as laptops._

CSS controls how a page looks: colours, spacing, layout and how it adapts to different screens.

## Key concepts

- Selectors, properties and the cascade
- The box model: content, padding, border and margin
- Flexbox for layout and media queries for different screen sizes

## Diagram

**The CSS box model.** Every element is a box: the content, then padding, then the border, then the margin around it.

```mermaid
flowchart LR
  margin["Margin<br/>space outside"]
  border["Border"]
  padding["Padding<br/>space inside"]
  content["Content<br/>text or image"]
  margin --> border --> padding --> content
  class margin external
  class border queue
  class padding client
  class content data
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

### A layout that adapts to phones

Side by side on a laptop, stacked on a phone, using flexbox and a media query.

```css
main {
  display: flex;
  gap: 24px;
}

@media (max-width: 600px) {
  main {
    flex-direction: column;
  }
}
```

**Try it yourself:**

1. Put the CSS inside a `<style>` tag in the `<head>` of your `index.html`, or in a `styles.css` file linked with `<link rel="stylesheet" href="styles.css">`.
2. Reload the page, then resize the window (or use device mode in developer tools) to see the effect.

### Responsive sites you use

Sites such as BBC News and Wikipedia rearrange the same content for phones and laptops with CSS, instead of building two separate websites.

## Try it

Style your notes page with flexbox so the form sits beside the list on a laptop and above it on a phone.

## Common mistakes

- Fixed pixel widths that break on small screens
- Very specific selectors that are hard to override

## Check your understanding

1. What are the four parts of the box model?
2. What is a media query for?

## Learn more from official sources

- [CSS (MDN)](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [CSS styling basics (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics)

## Explore further

**Ways to style a web app**

| Approach | What it is | Seen in |
| --- | --- | --- |
| Plain CSS | Stylesheets you write yourself | This learning platform |
| Utility classes | Small classes combined in HTML, such as Tailwind CSS | Many start-ups and dashboards |
| Component library | Ready-made styled components, such as Bootstrap or Fluent UI | Admin panels, enterprise apps |
| CSS-in-JS or CSS modules | Styles scoped to a component | React apps |

**Words to search for:** selector, cascade and specificity, box model, Flexbox, Grid, responsive design, media query, CSS custom properties.

**Further reading:**

- [Learn CSS (web.dev)](https://web.dev/learn/css)
- [Flexbox (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox)
- [Grid layout (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids)
- [Flexbox Froggy: a game for learning Flexbox](https://flexboxfroggy.com/)

Next: the module lab, [Notes page layout](../exercises/exercise-front-end-foundations.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/css>
