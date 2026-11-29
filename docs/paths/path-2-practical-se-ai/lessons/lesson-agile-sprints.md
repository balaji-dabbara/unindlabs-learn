---
contentType: lesson
lessonId: lesson-agile-sprints
pathId: path-2
moduleId: module-project-execution
title: Agile sprints
objectives:
  - 'Sprint planning, the daily stand-up, review and retrospective'
  - A sprint goal that gives the team focus
  - A definition of done the whole team agrees
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Agile sprints

Module: [Project execution](../modules/module-project-execution.md)

_Where this fits: This module begins with agile sprints, setting the foundation for everything that follows in project execution. Focus on understanding the reasoning first, then map each idea to your project work._

Sprints are short, fixed cycles in which a team plans, builds and reviews a slice of work. They create a steady rhythm of delivery and feedback.

## Key concepts

- Sprint planning, the daily stand-up, review and retrospective
- A sprint goal that gives the team focus
- A definition of done the whole team agrees

## Diagram

**Agile Sprints.** Visual map for Agile Sprints: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nAgile Sprints]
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

### Real-world example: Agile sprints

In project execution, teams use agile sprints to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Run a sprint planning session: agree a sprint goal, choose backlog items and confirm the definition of done. Record the decisions.

## Common mistakes

- Overfilling the sprint
- Stand-ups that turn into long status meetings

## Check your understanding

1. What is a sprint goal for?
2. What belongs in a definition of done?

## Learn more from official sources

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** agile sprints, project execution, agile sprints best practices, agile sprints design patterns, agile sprints trade-offs, agile sprints implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [Martin Fowler](https://martinfowler.com/)
- [The C4 model](https://c4model.com/)

Next: the module lab, [Sprint zero](../exercises/exercise-project-execution.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/agile-sprints>
