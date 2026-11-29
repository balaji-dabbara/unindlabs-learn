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
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Pull requests

Module: [GitHub workflow](../modules/module-github-workflow.md)

_Where this fits: A branch holds your change. A pull request asks the team to review it and merge it into main._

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

## In the real world

_Real products are simplified here to show the idea._

### A good pull request description

Reviewers should know what changed, why, and how it was tested.

```markdown
## What
Adds due dates to tasks and shows overdue tasks in red.

## Why
Closes #12. Students asked to see what is overdue.

## How I tested
- Unit tests for the overdue rule
- Manually created tasks due yesterday, today and tomorrow
```

**Try it yourself:**

1. Save it as a `.md` file in your repository, such as `README.md`.
2. Preview it in VS Code with Ctrl+Shift+V (Cmd+Shift+V on macOS), or view it on GitHub.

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

## Explore further

**What a good pull request includes**

| Part | Example |
| --- | --- |
| Title that says what changed | “Add search by student name” |
| Why the change is needed | “Mentors could not find a learner quickly” |
| How to test it | “Run the app, search ‘Asha’, expect one result” |
| Linked issue | “Closes #42” |
| Screenshots for UI changes | Before and after |

**Words to search for:** pull request (PR), merge request, draft PR, PR template, status checks, squash merge, linked issue.

**Further reading:**

- [Creating a pull request (GitHub Docs)](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request)
- [Linking a pull request to an issue (GitHub Docs)](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
- [About merge methods on GitHub](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github)

Next: the module lab, [Review swap](../exercises/exercise-github-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/pull-requests>
