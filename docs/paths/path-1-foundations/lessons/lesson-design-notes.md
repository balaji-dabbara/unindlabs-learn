---
contentType: lesson
lessonId: lesson-design-notes
pathId: path-1
moduleId: module-professional-engineering
title: Design notes
objectives:
  - 'Goal, design, data model and decisions'
  - A diagram of the main parts
  - Recording a decision with the alternative you rejected
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Design notes

Module: [Professional engineering](../modules/module-professional-engineering.md)

_Where this fits: A README explains what a project is and how to run it. A design note explains why it is built the way it is._

A short design note records what you will build and why, so the team can catch problems before code is written.

## Key concepts

- Goal, design, data model and decisions
- A diagram of the main parts
- Recording a decision with the alternative you rejected

## Diagram

**What goes in a design note.** A one-page design note covers the goal, the design, the data and at least one decision with the alternative you rejected.

```mermaid
flowchart LR
  note["Design note"]
  goal["Goal"]
  diagram["Diagram of<br/>the main parts"]
  data["Data model"]
  decision["Decision"]
  alt["Rejected alternative<br/>and why"]
  note --> goal
  note --> diagram
  note --> data
  note --> decision --> alt
  class note service
  class goal,diagram,data,decision client
  class alt external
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

### A one-page design note

Short enough to read in two minutes.

```markdown
# Design: due dates

Goal: show students which tasks are overdue.

Design: add a due_on column; the API returns isOverdue.

Decision: calculate isOverdue in the API, not the browser.
Rejected: calculating in the browser, because phone clocks can be wrong.
```

**Try it yourself:**

1. Save it as a `.md` file in your repository, such as `README.md`.
2. Preview it in VS Code with Ctrl+Shift+V (Cmd+Shift+V on macOS), or view it on GitHub.

## Try it

Write a one-page design note for your next feature with a Mermaid diagram and one recorded decision.

## Common mistakes

- Writing the note after the code
- Listing features with no decisions or trade-offs

## Check your understanding

1. What should a design note contain?
2. Why record rejected alternatives?

## Learn more from official sources

- [Architecture decision records](https://adr.github.io/)

## Explore further

**Kinds of design writing**

| Document | Length | Captures |
| --- | --- | --- |
| Design note | One page | The problem, the plan and the main trade-off |
| ADR | Half a page | One decision, its context and consequences |
| Design doc or RFC | Several pages | A larger change, reviewed before building |

**Words to search for:** architecture decision record (ADR), design doc, trade-off, alternatives considered, C4 model, RFC process.

**Further reading:**

- [Documenting architecture decisions (Michael Nygard)](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
- [The C4 model for software architecture](https://c4model.com/)
- [Architecture decision record (Azure Well-Architected)](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record)

Next: the module lab, [Make your project professional](../exercises/exercise-professional-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/design-notes>
