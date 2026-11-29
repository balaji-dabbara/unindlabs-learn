---
contentType: lesson
lessonId: lesson-pull-requests
pathId: path-1
moduleId: module-github-workflow
title: Pull requests
objectives:
  - 'A clear title and description: what, why and how it was tested'
  - Linking the pull request to its issue
  - Keeping pull requests small enough to review
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Pull requests

Module: [GitHub workflow](../modules/module-github-workflow.md)

A pull request asks the team to review and merge your branch. It is where code is discussed, improved and approved.

## Key concepts

- A clear title and description: what, why and how it was tested
- Linking the pull request to its issue
- Keeping pull requests small enough to review

## Diagram

**The life of a pull request.** A pull request moves from open to review to merged, going back for changes as often as needed.

```mermaid
stateDiagram-v2
  [*] --> Open: push branch, open PR
  Open --> InReview: reviewer assigned
  InReview --> ChangesRequested: comments
  ChangesRequested --> InReview: follow-up commits
  InReview --> Approved: looks good
  Approved --> Merged: merge into main
  Merged --> [*]
```

## Try it

Push a branch and open a pull request that explains the change, the reason and how you tested it.

## Common mistakes

- Empty descriptions
- Mixing unrelated changes in one pull request

## Check your understanding

1. What belongs in a pull request description?
2. Why keep pull requests small?

## Learn more from official sources

- [About pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)

Next: the module lab, [Review swap](../exercises/exercise-github-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/pull-requests>
