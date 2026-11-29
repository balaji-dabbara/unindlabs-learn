---
contentType: lesson
lessonId: lesson-pull-requests-on-github
pathId: path-2
moduleId: module-git-and-collaboration
title: Pull requests on GitHub
objectives:
  - Descriptions that link the issue and explain the change
  - Draft pull requests for early feedback
  - Keeping pull requests small and focused
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Pull requests on GitHub

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

_Where this fits: After branching strategies, this lesson moves to pull requests on github so you can apply the previous concept with more depth and better engineering judgment._

A good pull request makes review easy: it is small, explains the why and shows how it was tested.

## Key concepts

- Descriptions that link the issue and explain the change
- Draft pull requests for early feedback
- Keeping pull requests small and focused

## Diagram

**Pull Requests On Github.** Visual map for Pull Requests On Github: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nPull Requests On Github]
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

### Real-world example: Pull requests on GitHub

In git & collaboration, teams use pull requests on github to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Open a pull request with a template that asks for the change, the reason, testing done and screenshots, and use it for your next feature.

## Common mistakes

- Mixing unrelated changes in one pull request
- Empty descriptions

## Check your understanding

1. What should every pull request description include?
2. When would you open a draft pull request?

## Learn more from official sources

- [Pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests)
- [Git documentation](https://git-scm.com/doc)

## Explore further

**Words to search for:** pull requests on github, git & collaboration, pull requests on github best practices, pull requests on github design patterns, pull requests on github trade-offs, pull requests on github implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/pull-requests-on-github>
