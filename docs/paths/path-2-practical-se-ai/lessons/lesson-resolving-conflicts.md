---
contentType: lesson
lessonId: lesson-resolving-conflicts
pathId: path-2
moduleId: module-git-and-collaboration
title: Resolving conflicts
objectives:
  - Merge versus rebase and their effect on history
  - Resolving conflicts and re-running tests
  - Never rewriting shared history
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Resolving conflicts

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

_Where this fits: After code review, this lesson moves to resolving conflicts so you can apply the previous concept with more depth and better engineering judgment._

In a busy team, conflicts are normal. Resolving them with rebase or merge while keeping history readable is part of the job.

## Key concepts

- Merge versus rebase and their effect on history
- Resolving conflicts and re-running tests
- Never rewriting shared history

## Diagram

**Resolving Conflicts.** Merge versus rebase and their effect on history; Resolving conflicts and re-running tests

```mermaid
gitGraph
commit id: "shared base"
branch feature
commit id: "feature edits"
checkout main
commit id: "main edits same lines"
checkout feature
merge main id: "resolve conflict and test"
checkout main
merge feature id: "integrate reviewed result"
```

## In the real world

_Real products are simplified here to show the idea._

### Resolving competing API changes

Two branches edit the booking response DTO: one adds a confirmation ID and another adds a status field. The author resolves the conflict by retaining both contract changes, checks the OpenAPI output, and reruns the API and client tests before updating the pull request.

## Try it

Rebase your feature branch on the latest `main`, resolve the conflicts, run the tests and push with `--force-with-lease`.

## Common mistakes

- Force-pushing over a teammate’s work
- Resolving conflicts without running the tests

## Check your understanding

1. When is rebasing unsafe?
2. What does `--force-with-lease` protect against?

## Learn more from official sources

- [Pro Git: rebasing](https://git-scm.com/book/en/v2)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

## Explore further

**Words to search for:** resolving conflicts, git & collaboration, resolving conflicts best practices, resolving conflicts design patterns, resolving conflicts trade-offs, resolving conflicts implementation checklist.

**Further reading:**

- [Git documentation](https://git-scm.com/doc)
- [Architecture Decision Records](https://adr.github.io/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/resolving-conflicts>
