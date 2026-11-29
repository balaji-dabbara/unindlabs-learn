---
contentType: lesson
lessonId: lesson-branch-protection-and-required-checks
pathId: path-2
moduleId: module-continuous-integration
title: Branch protection & required checks
objectives:
  - Protecting `main`
  - Required status checks and required reviews
  - Rules for administrators too
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Branch protection & required checks

Module: [Continuous integration](../modules/module-continuous-integration.md)

_Where this fits: After running tests on every pull request, this lesson moves to branch protection & required checks so you can apply the previous concept with more depth and better engineering judgment._

Branch protection makes the rules real: no merging without passing checks and a review. It turns good intentions into a guarantee.

## Key concepts

- Protecting `main`
- Required status checks and required reviews
- Rules for administrators too

## Diagram

**Branch Protection And Required Checks.** Visual map for Branch Protection And Required Checks: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nBranch Protection And Required Checks]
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

### Real-world example: Branch protection & required checks

In continuous integration, teams use branch protection & required checks to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Protect `main` so a pull request needs a passing CI check and one approval. Prove it by trying to merge a failing pull request.

## Common mistakes

- Allowing administrators to bypass every rule
- Required checks that never run, blocking every merge

## Check your understanding

1. What does a required status check do?
2. Why protect `main` even in a small team?

## Learn more from official sources

- [Pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests)
- [Git documentation](https://git-scm.com/doc)

## Explore further

**Words to search for:** branch protection & required checks, continuous integration, branch protection & required checks best practices, branch protection & required checks design patterns, branch protection & required checks trade-offs, branch protection & required checks implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [React documentation](https://react.dev/)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

Next: the module lab, [CI pipeline](../exercises/exercise-continuous-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/branch-protection-and-required-checks>
