---
contentType: lesson
lessonId: lesson-build-and-release
pathId: path-3
moduleId: module-capstone-delivery
title: Build & release
objectives:
  - 'Small, reviewed changes through CI'
  - Releasing behind flags
  - Keeping environments in step
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Build & release

Module: [Capstone delivery](../modules/module-capstone-delivery.md)

_Where this fits: After design review, this lesson moves to build & release so you can apply the previous concept with more depth and better engineering judgment._

Building the capstone means integrating continuously and releasing through the pipeline, exactly as a production team would.

## Key concepts

- Small, reviewed changes through CI
- Releasing behind flags
- Keeping environments in step

## Diagram

**Build And Release.** Visual map for Build And Release: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nBuild And Release]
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

### Real-world example: Build & release

In capstone delivery, teams use build & release to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Ship each capstone feature through the full pipeline to staging, with tests, scans and an approval before production.

## Common mistakes

- A big-bang integration at the end
- Manual hotfixes outside the pipeline

## Check your understanding

1. Why release behind flags?
2. What should stop a release?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** build & release, capstone delivery, build & release best practices, build & release design patterns, build & release trade-offs, build & release implementation checklist.

**Further reading:**

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Git documentation](https://git-scm.com/doc)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)

Next: the module lab, [Go-live readiness review](../exercises/exercise-capstone-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/build-and-release>
