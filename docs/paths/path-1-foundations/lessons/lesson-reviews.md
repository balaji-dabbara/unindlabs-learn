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
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Reviews

Module: [GitHub workflow](../modules/module-github-workflow.md)

_Where this fits: Pull requests exist so that others can review your work. This lesson is about giving and receiving that feedback well._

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

## In the real world

_Real products are simplified here to show the idea._

### Helpful review comments

Specific, kind and actionable.

```
Question: what happens if dueOn is in the past when the task is created?
Suggestion: could we move this check into Task.Validate() so the API and tests share it?
Nice: the test names make the rules very clear.
```

### Review at scale

Open-source projects such as .NET and React accept changes only after review by maintainers, often with automated checks first.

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

## Explore further

**What reviewers look for, in order of importance**

| Check | Question |
| --- | --- |
| Correctness | Does it do what the PR says, including edge cases? |
| Security | Is input validated and are secrets kept out? |
| Tests | Is the change tested, and do the tests pass? |
| Readability | Will the next person understand it? |
| Style | Does it follow the team’s conventions? (Let tools catch most of this.) |

**Words to search for:** code review, review comment, approve vs request changes, nit, reviewer checklist, CODEOWNERS, pair programming.

**Further reading:**

- [Google engineering practices: code review](https://google.github.io/eng-practices/review/)
- [How to do a code review (Google)](https://google.github.io/eng-practices/review/reviewer/)
- [About code owners (GitHub Docs)](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)

Next: the module lab, [Review swap](../exercises/exercise-github-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/reviews>
