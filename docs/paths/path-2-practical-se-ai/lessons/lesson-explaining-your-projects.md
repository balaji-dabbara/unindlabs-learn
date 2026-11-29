---
contentType: lesson
lessonId: lesson-explaining-your-projects
pathId: path-2
moduleId: module-interview-readiness
title: Explaining your projects
objectives:
  - 'Situation, task, action and result'
  - Naming your own contribution in a team project
  - Discussing a trade-off and what you would change
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Explaining your projects

Module: [Interview readiness](../modules/module-interview-readiness.md)

_Where this fits: After system design basics for interviews, this lesson moves to explaining your projects so you can apply the previous concept with more depth and better engineering judgment._

Interviewers want to know what you did, why and what you learned. A clear story about your own project is often the strongest part of an interview.

## Key concepts

- Situation, task, action and result
- Naming your own contribution in a team project
- Discussing a trade-off and what you would change

## Diagram

**Explaining Your Projects.** Visual map for Explaining Your Projects: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nExplaining Your Projects]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: Explaining your projects

In interview readiness, teams use explaining your projects to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Prepare and record a short walkthrough of your capstone covering the problem, your contribution, one trade-off and the result. Watch it back and improve it.

## Common mistakes

- Saying ‘we’ for everything so your role is unclear
- Listing technologies without explaining decisions

## Check your understanding

1. What does each part of the STAR structure cover?
2. Why mention a trade-off?

## Learn more from official sources

- [Markdown basic syntax](https://www.markdownguide.org/basic-syntax/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** explaining your projects, interview readiness, explaining your projects best practices, explaining your projects design patterns, explaining your projects trade-offs, explaining your projects implementation checklist.

**Further reading:**

- [Architecture Decision Records](https://adr.github.io/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)

Next: the module lab, [Mock interview loop](../exercises/exercise-interview-readiness.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/explaining-your-projects>
