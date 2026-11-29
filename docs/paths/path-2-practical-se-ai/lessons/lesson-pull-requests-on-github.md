---
contentType: lesson
lessonId: lesson-pull-requests-on-github
pathId: path-2
moduleId: module-git-and-collaboration
title: Pull requests on GitHub
objectives:
  - Descriptions that link the issue and explain the change
  - Draft pull requests for early feedback
  - Keeping pull requests small and focused
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Pull requests on GitHub

Module: [Git & collaboration](../modules/module-git-and-collaboration.md)

_Where this fits: After branching strategies, this lesson moves to pull requests on github so you can apply the previous concept with more depth and better engineering judgment._

A good pull request makes review easy: it is small, explains the why and shows how it was tested.

## Key concepts

- Descriptions that link the issue and explain the change
- Draft pull requests for early feedback
- Keeping pull requests small and focused

## Diagram

**Pull Requests On Github.** Descriptions that link the issue and explain the change; Draft pull requests for early feedback

```mermaid
sequenceDiagram
actor Author
participant Git as Feature branch
participant CI as Required checks
participant Review as Reviewer
participant Main as Protected main
Author->>Git: Push focused commits
Author->>Review: Open PR linked to issue
Review->>CI: Checks run
CI-->>Review: Pass or actionable failure
Review-->>Author: Approve or request changes
Author->>Git: Address feedback
Review->>Main: Merge after approval and checks
```

## In the real world

_Real products are simplified here to show the idea._

### Making a pull request reviewable

A pull request that adds event pagination links its issue, explains the user impact, lists the API and UI tests run, and includes a screenshot of the changed screen. Reviewers can focus on the design and edge cases rather than asking what the change is meant to do.

## Try it

Open a pull request with a template that asks for the change, the reason, testing done and screenshots, and use it for your next feature.

## Common mistakes

- Mixing unrelated changes in one pull request
- Empty descriptions

## Check your understanding

1. What should every pull request description include?
2. When would you open a draft pull request?

## Learn more from official sources

- [Pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests)
- [Git documentation](https://git-scm.com/doc)

## Explore further

**Words to search for:** pull requests on github, git & collaboration, pull requests on github best practices, pull requests on github design patterns, pull requests on github trade-offs, pull requests on github implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

Next: the module lab, [Team feature branches](../exercises/exercise-git-and-collaboration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/pull-requests-on-github>
