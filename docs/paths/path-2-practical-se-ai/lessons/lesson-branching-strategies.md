---
contentType: lesson
lessonId: lesson-branching-strategies
pathId: path-2
moduleId: module-git-and-collaboration
title: Branching strategies
objectives:
  - Trunk-based development and short-lived feature branches
  - Naming branches after issues
  - Keeping `main` always releasable
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Branching strategies

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

_Where this fits: This module begins with branching strategies, setting the foundation for everything that follows in git & collaboration. Focus on understanding the reasoning first, then map each idea to your project work._

A branching strategy is the team’s agreement on how changes flow into `main`. Simple trunk-based development with short branches suits most teams.

## Key concepts

- Trunk-based development and short-lived feature branches
- Naming branches after issues
- Keeping `main` always releasable

## Diagram

**Branching Strategies.** Trunk-based development and short-lived feature branches; Naming branches after issues

```mermaid
gitGraph
commit id: "main stays releasable"
branch feature/search
commit id: "small tested change"
commit id: "review feedback"
checkout main
merge feature/search id: "merge after checks"
commit id: "release candidate"
```

## In the real world

_Real products are simplified here to show the idea._

### Keeping a small feature branch short-lived

A developer branches from `main` to add event filtering, opens a draft pull request early, and merges after checks pass. Small changes reduce the chance that the branch conflicts with teammates' work or leaves `main` unstable.

## Try it

Agree a branching strategy with your team, write it in CONTRIBUTING.md and use it for the next three features.

## Common mistakes

- Long-lived branches that drift far from `main`
- Too many branch types for a small team

## Check your understanding

1. What is trunk-based development?
2. Why keep branches short-lived?

## Learn more from official sources

- [Pro Git: branching workflows](https://git-scm.com/book/en/v2)
- [Git documentation](https://git-scm.com/doc)

## Explore further

**Words to search for:** branching strategies, git & collaboration, branching strategies best practices, branching strategies design patterns, branching strategies trade-offs, branching strategies implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [C# documentation](https://learn.microsoft.com/en-us/dotnet/csharp/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/branching-strategies>
