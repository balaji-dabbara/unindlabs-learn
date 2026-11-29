---
contentType: lesson
lessonId: lesson-design-docs
pathId: path-3
moduleId: module-system-design-and-architecture
title: Design docs
objectives:
  - 'Structure: context, goals, non-goals, design, alternatives and risks'
  - Architecture decision records (ADRs)
  - 'Diagrams at the right level, such as C4 context and container views'
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Design docs

Module: [System design & architecture](../modules/module-system-design-and-architecture.md)

_Where this fits: After events & messaging, this lesson moves to design docs so you can apply the previous concept with more depth and better engineering judgment._

A design document lets reviewers challenge a design before it is built. Architecture decision records keep the reasoning for the future.

## Key concepts

- Structure: context, goals, non-goals, design, alternatives and risks
- Architecture decision records (ADRs)
- Diagrams at the right level, such as C4 context and container views

## Diagram

**Design Docs.** Structure: context, goals, non-goals, design, alternatives and risks; Architecture decision records (ADRs)

```mermaid
flowchart TD
context[Context and problem] --> goals[Goals and non-goals]
goals --> design[Proposed design and C4 views]
design --> alternatives[Alternatives considered]
alternatives --> risks[Failure modes and risks]
risks --> adr[ADR records decision and consequences]
adr --> review[Review before implementation]
review -->|accepted| build[Implementation follows decision]
review -->|changes| design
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

### Real-world example: Design docs

In system design & architecture, teams use design docs to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Write a design document for the booking system with a C4 container diagram and two ADRs, then hold a review and record the outcome.

## Common mistakes

- Design docs with no alternatives considered
- Diagrams that mix every level of detail

## Check your understanding

1. What goes in an ADR?
2. Why list non-goals?

## Learn more from official sources

- [Architecture decision records](https://adr.github.io/)
- [The C4 model](https://c4model.com/)

## Explore further

**Words to search for:** design docs, system design & architecture, design docs best practices, design docs design patterns, design docs trade-offs, design docs implementation checklist.

**Further reading:**

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Architecture review](../exercises/exercise-system-design-and-architecture.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/design-docs>
