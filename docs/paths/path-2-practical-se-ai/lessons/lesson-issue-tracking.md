---
contentType: lesson
lessonId: lesson-issue-tracking
pathId: path-2
moduleId: module-project-execution
title: Issue tracking
objectives:
  - Writing issues with context and acceptance criteria
  - 'Labels, milestones and project boards'
  - Linking pull requests to issues
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Issue tracking

Module: [Project execution](../modules/module-project-execution.md)

_Where this fits: After agile sprints, this lesson moves to issue tracking so you can apply the previous concept with more depth and better engineering judgment._

Issues are how a team knows what to do, who is doing it and what done means. Clear issues prevent wasted work.

## Key concepts

- Writing issues with context and acceptance criteria
- Labels, milestones and project boards
- Linking pull requests to issues

## Diagram

**Issue Tracking.** Visual map for Issue Tracking: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nIssue Tracking]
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

### Real-world example: Issue tracking

In project execution, teams use issue tracking to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Write five backlog issues for your capstone with acceptance criteria, labels and owners, and set up a project board.

## Common mistakes

- Issues with only a title
- Work happening outside the tracker

## Check your understanding

1. What makes an issue actionable?
2. Why link pull requests to issues?

## Learn more from official sources

- [GitHub Issues (GitHub Docs)](https://docs.github.com/en/issues)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** issue tracking, project execution, issue tracking best practices, issue tracking design patterns, issue tracking trade-offs, issue tracking implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [OWASP](https://owasp.org/)

Next: the module lab, [Sprint zero](../exercises/exercise-project-execution.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/issue-tracking>
