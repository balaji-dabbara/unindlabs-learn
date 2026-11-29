---
contentType: lesson
lessonId: lesson-plan
pathId: path-1
moduleId: module-software-engineering-workflow
title: Plan
objectives:
  - 'Start from a user problem, not a feature idea'
  - Write acceptance criteria that say when the work is done
  - Break work into small issues that can be delivered one at a time
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Plan

Module: [Software engineering workflow](../modules/module-software-engineering-workflow.md)

_Where this fits: You now know what software is made of and the shapes it takes. The next question is how professional teams build it, and every piece of work starts with a plan._

Planning decides what to build and why before anyone writes code. Small, clear plans save far more time than they cost.

## Key concepts

- Start from a user problem, not a feature idea
- Write acceptance criteria that say when the work is done
- Break work into small issues that can be delivered one at a time

## Diagram

**From a problem to planned work.** Planning turns a user problem into a story with acceptance criteria, then into small issues the team can deliver one at a time.

```mermaid
flowchart LR
  problem(["User problem"])
  story["User story"]
  criteria["Acceptance criteria"]
  i1["Issue 1"]
  i2["Issue 2"]
  i3["Issue 3"]
  problem --> story --> criteria
  criteria --> i1
  criteria --> i2
  criteria --> i3
  class problem user
  class story,criteria client
  class i1,i2,i3 queue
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

### Planning a password reset feature

Before coding, the team writes the story and how they will know it is done.

```
Story: As a student, I want to reset my password so that I can sign in if I forget it.

Acceptance criteria:
- A reset link is emailed within one minute
- The link stops working after 30 minutes
- The new password must be at least 12 characters
```

## Try it

Write a user story and three acceptance criteria for ‘students can reset their password’.

## Common mistakes

- Starting to code before agreeing what done means
- Plans so big they never finish

## Check your understanding

1. What is an acceptance criterion?
2. Why break work into small issues?

## Learn more from official sources

- [What is DevOps? (Microsoft Learn)](https://learn.microsoft.com/en-us/devops/what-is-devops)

## Explore further

**Common ways teams plan work**

| Approach | How it works | Suits |
| --- | --- | --- |
| Scrum | Fixed sprints with planning, review and retrospective | Teams that ship in regular cycles |
| Kanban | A board with limits on work in progress | Support and continuous flow of work |
| Waterfall | Each phase finishes before the next starts | Fixed, well-understood requirements |

**Words to search for:** requirements, user story, acceptance criteria, backlog, MVP (minimum viable product), Scrum, Kanban, estimation.

**Further reading:**

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html)
- [Manifesto for Agile Software Development](https://agilemanifesto.org/)
- [User stories (Atlassian)](https://www.atlassian.com/agile/project-management/user-stories)
- [What is Kanban? (Atlassian)](https://www.atlassian.com/agile/kanban)

Next: the module lab, [Trace the lifecycle of a feature](../exercises/exercise-software-engineering-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/plan>
