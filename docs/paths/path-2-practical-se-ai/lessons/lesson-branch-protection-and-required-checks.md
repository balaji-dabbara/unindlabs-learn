---
contentType: lesson
lessonId: lesson-branch-protection-and-required-checks
pathId: path-2
moduleId: module-continuous-integration
title: Branch protection & required checks
objectives:
  - Protecting `main`
  - Required status checks and required reviews
  - Rules for administrators too
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Branch protection & required checks

Module: [Continuous integration](../modules/module-continuous-integration.md)

_Where this fits: After running tests on every pull request, this lesson moves to branch protection & required checks so you can apply the previous concept with more depth and better engineering judgment._

Branch protection makes the rules real: no merging without passing checks and a review. It turns good intentions into a guarantee.

## Key concepts

- Protecting `main`
- Required status checks and required reviews
- Rules for administrators too

## Diagram

**Branch Protection And Required Checks.** Protecting `main`; Required status checks and required reviews

```mermaid
stateDiagram-v2
[*] --> OpenPR
OpenPR --> ChecksRunning
ChecksRunning --> Blocked: required check fails
Blocked --> ChecksRunning: push fix
ChecksRunning --> ReviewPending: all checks pass
ReviewPending --> Blocked: changes requested
ReviewPending --> Mergeable: approvals satisfied
Mergeable --> Merged
Merged --> [*]
```

## In the real world

_Real products are simplified here to show the idea._

### Blocking a merge when the browser test fails

The repository requires a named API, client and browser-test status check plus one review before merging to `main`. If a workflow is renamed, maintainers update the required check deliberately; an obsolete check name can otherwise leave pull requests permanently blocked.

## Try it

Protect `main` so a pull request needs a passing CI check and one approval. Prove it by trying to merge a failing pull request.

## Common mistakes

- Allowing administrators to bypass every rule
- Required checks that never run, blocking every merge

## Check your understanding

1. What does a required status check do?
2. Why protect `main` even in a small team?

## Learn more from official sources

- [Pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests)
- [Git documentation](https://git-scm.com/doc)

## Explore further

**Words to search for:** branch protection & required checks, continuous integration, branch protection & required checks best practices, branch protection & required checks design patterns, branch protection & required checks trade-offs, branch protection & required checks implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [React documentation](https://react.dev/)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

Next: the module lab, [CI pipeline](../exercises/exercise-continuous-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/branch-protection-and-required-checks>
