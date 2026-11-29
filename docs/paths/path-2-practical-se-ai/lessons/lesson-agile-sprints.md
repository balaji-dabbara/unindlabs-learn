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

**Agile Sprints.** Sprint planning, the daily stand-up, review and retrospective; A sprint goal that gives the team focus

```mermaid
stateDiagram-v2
[*] --> Planning: choose sprint goal
Planning --> InProgress: select ready work
InProgress --> Review: daily coordination and build
Review --> Retrospective: demo completed increment
Retrospective --> Planning: owned improvement actions
InProgress --> Planning: unfinished work is re-planned, not hidden
```

## In the real world

_Real products are simplified here to show the idea._

### Planning one coherent sprint goal

A team selects a thin vertical slice: attendees can filter events by date and see an empty state when none match. API, UI and test work are included only if they support that outcome; the definition of done includes review, CI and a working staging demo.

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
