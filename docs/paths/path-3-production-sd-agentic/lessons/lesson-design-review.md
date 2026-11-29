---
contentType: lesson
lessonId: lesson-design-review
pathId: path-3
moduleId: module-capstone-delivery
title: Design review
objectives:
  - 'Presenting requirements, design and alternatives'
  - Answering challenges with evidence
  - Recording decisions and follow-up actions
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Design review

Module: [Capstone delivery](../modules/module-capstone-delivery.md)

_Where this fits: This module begins with design review, setting the foundation for everything that follows in capstone delivery. Focus on understanding the reasoning first, then map each idea to your project work._

The capstone design review is a formal check that the design meets requirements and that its risks are understood before the build.

## Key concepts

- Presenting requirements, design and alternatives
- Answering challenges with evidence
- Recording decisions and follow-up actions

## Diagram

**Design Review.** Presenting requirements, design and alternatives; Answering challenges with evidence

```mermaid
sequenceDiagram
actor Presenter
participant Reviewers
participant Design as Design document
participant ADR as Decision record
Presenter->>Reviewers: State requirements and non-goals
Presenter->>Design: Show architecture and failure modes
Reviewers->>Presenter: Challenge assumptions and alternatives
Presenter->>ADR: Record decision and consequences
Reviewers-->>ADR: Approve or request evidence
ADR-->>Team: Publish follow-up actions with owners
```

## In the real world

_Real products are simplified here to show the idea._

### Real-world example: Design review

In capstone delivery, teams use design review to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Present your capstone design to mentors, record every question and decision, and update the design document afterwards.

## Common mistakes

- Defending the design instead of exploring concerns
- Decisions made in the room and never written down

## Check your understanding

1. What should a design review produce?
2. How should you respond to a challenge you cannot answer?

## Learn more from official sources

- [Azure Well-Architected Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/well-architected/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** design review, capstone delivery, design review best practices, design review design patterns, design review trade-offs, design review implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Go-live readiness review](../exercises/exercise-capstone-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/design-review>
