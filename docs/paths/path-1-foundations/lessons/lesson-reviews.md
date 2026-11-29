---
contentType: lesson
lessonId: lesson-reviews
pathId: path-1
moduleId: module-github-workflow
title: Reviews
objectives:
  - 'Review for correctness, readability and tests'
  - 'Comments that are specific, kind and actionable'
  - Responding with changes or a clear reason
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Reviews

Module: [GitHub workflow](../modules/module-github-workflow.md)

Code review catches bugs and spreads knowledge, but only if feedback is given and received well.

## Key concepts

- Review for correctness, readability and tests
- Comments that are specific, kind and actionable
- Responding with changes or a clear reason

## Diagram

**A review conversation.** Reviewers leave specific comments; the author answers each with a change or a reason, until the pull request is approved.

```mermaid
sequenceDiagram
  actor Author
  actor Reviewer
  Author->>Reviewer: opens PR with description and tests
  Reviewer-->>Author: question, suggestion, praise
  Author->>Reviewer: follow-up commit and replies
  Reviewer-->>Author: approves
  Author->>Author: merges into main
```

## Try it

Review a classmate’s pull request with three comments: a question, a suggestion and something done well. Reply to every comment on yours.

## Common mistakes

- Vague comments such as ‘this is bad’
- Approving without reading

## Check your understanding

1. What makes a review comment helpful?
2. How should you respond to feedback you disagree with?

## Learn more from official sources

- [About pull request reviews (GitHub Docs)](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews)

Next: the module lab, [Review swap](../exercises/exercise-github-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/reviews>
