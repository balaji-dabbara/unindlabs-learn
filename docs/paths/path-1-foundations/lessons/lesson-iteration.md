---
contentType: lesson
lessonId: lesson-iteration
pathId: path-1
moduleId: module-product-delivery
title: Iteration
objectives:
  - Prioritise the improvements that matter most to users
  - Deliver one small improvement at a time
  - Measure whether the change helped
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Iteration

Module: [Product delivery](../modules/module-product-delivery.md)

_Where this fits: Feedback is only useful if you act on it. Iteration turns it into small improvements, the same cycle you met in the very first lessons, and the habit you will take into your capstone and Path 2._

Iteration means improving a product in small cycles: build, release, learn, improve. Real products are never finished; they get better step by step.

## Key concepts

- Prioritise the improvements that matter most to users
- Deliver one small improvement at a time
- Measure whether the change helped

## Diagram

**The iteration cycle.** Products improve in small cycles: build, release, learn from users, and improve again.

```mermaid
flowchart LR
  build["Build"]
  release["Release"]
  learn["Learn<br/>feedback and data"]
  improve["Improve"]
  build --> release --> learn --> improve --> build
  class build,improve client
  class release service
  class learn queue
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

### Products that started small

Many products launched with one core feature and grew in small iterations based on what users did. Online marketplaces and food delivery apps typically started in a handful of cities with a few categories before expanding.

## Try it

Choose the most important feedback issue, deliver it through a pull request and show the change in a short second demo.

## Common mistakes

- Trying to fix everything at once
- Changing things without checking if they helped

## Check your understanding

1. What is an iteration?
2. How do you choose what to improve first?

## Learn more from official sources

- [What is DevOps? (Microsoft Learn)](https://learn.microsoft.com/en-us/devops/what-is-devops)

## Explore further

**Deciding what to do next**

| Method | How it works |
| --- | --- |
| MoSCoW | Sort work into Must, Should, Could and Won’t |
| Impact vs effort | Do high-impact, low-effort work first |
| Fix what blocks users | Bugs that stop the main journey come first |

**Words to search for:** iteration, MVP, build–measure–learn, prioritisation, MoSCoW, release notes, semantic versioning.

**Further reading:**

- [Semantic Versioning](https://semver.org/)
- [MoSCoW method (Wikipedia)](https://en.wikipedia.org/wiki/MoSCoW_method)
- [Minimum viable product (Wikipedia)](https://en.wikipedia.org/wiki/Minimum_viable_product)

Next: the module lab, [Rehearse, gather feedback, improve](../exercises/exercise-product-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/iteration>
