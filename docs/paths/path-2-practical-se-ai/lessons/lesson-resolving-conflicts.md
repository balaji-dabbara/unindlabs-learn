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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Resolving conflicts

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

In a busy team, conflicts are normal. Resolving them with rebase or merge while keeping history readable is part of the job.

## Key concepts

- Merge versus rebase and their effect on history
- Resolving conflicts and re-running tests
- Never rewriting shared history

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

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/resolving-conflicts>
