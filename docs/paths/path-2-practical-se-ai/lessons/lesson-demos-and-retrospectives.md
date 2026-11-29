---
contentType: lesson
lessonId: lesson-demos-and-retrospectives
pathId: path-2
moduleId: module-project-execution
title: Demos & retrospectives
objectives:
  - Demoing working software against the sprint goal
  - Running a blameless retrospective
  - Turning retrospective points into owned actions
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Demos & retrospectives

Module: [Project execution](../modules/module-project-execution.md)

_Where this fits: After estimation, this lesson moves to demos & retrospectives so you can apply the previous concept with more depth and better engineering judgment._

Demos show stakeholders working software; retrospectives help the team improve how it works. Both close the feedback loop.

## Key concepts

- Demoing working software against the sprint goal
- Running a blameless retrospective
- Turning retrospective points into owned actions

## Diagram

**Demos And Retrospectives.** Visual map for Demos And Retrospectives: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nDemos And Retrospectives]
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

### Real-world example: Demos & retrospectives

In project execution, teams use demos & retrospectives to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Demo your sprint’s work to mentors, then run a retrospective and agree two improvement actions with owners.

## Common mistakes

- Demoing slides instead of software
- Retrospectives with no follow-up

## Check your understanding

1. What should a demo prove?
2. How do you make retrospective actions happen?

## Learn more from official sources

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** demos & retrospectives, project execution, demos & retrospectives best practices, demos & retrospectives design patterns, demos & retrospectives trade-offs, demos & retrospectives implementation checklist.

**Further reading:**

- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [React documentation](https://react.dev/)
- [SRE Book](https://sre.google/sre-book/table-of-contents/)

Next: the module lab, [Sprint zero](../exercises/exercise-project-execution.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/demos-and-retrospectives>
