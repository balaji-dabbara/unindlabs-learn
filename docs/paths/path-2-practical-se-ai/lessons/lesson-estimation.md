---
contentType: lesson
lessonId: lesson-estimation
pathId: path-2
moduleId: module-project-execution
title: Estimation
objectives:
  - Relative sizing with story points or t-shirt sizes
  - Splitting large items until they are small enough
  - 'Using past delivery to plan, not wishful thinking'
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Estimation

Module: [Project execution](../modules/module-project-execution.md)

_Where this fits: After issue tracking, this lesson moves to estimation so you can apply the previous concept with more depth and better engineering judgment._

Estimates help a team decide what fits and spot risky work early. Relative sizing is usually more reliable than guessing hours.

## Key concepts

- Relative sizing with story points or t-shirt sizes
- Splitting large items until they are small enough
- Using past delivery to plan, not wishful thinking

## Diagram

**Estimation.** Visual map for Estimation: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nEstimation]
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

### Real-world example: Estimation

In project execution, teams use estimation to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Size your capstone backlog with the team using relative estimates. Split anything too large and compare your plan with what you finish.

## Common mistakes

- Treating estimates as promises
- Never comparing estimates with actual results

## Check your understanding

1. Why prefer relative sizing?
2. What should you do with an item that is too large?

## Learn more from official sources

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** estimation, project execution, estimation best practices, estimation design patterns, estimation trade-offs, estimation implementation checklist.

**Further reading:**

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Architecture Decision Records](https://adr.github.io/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)

Next: the module lab, [Sprint zero](../exercises/exercise-project-execution.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/estimation>
