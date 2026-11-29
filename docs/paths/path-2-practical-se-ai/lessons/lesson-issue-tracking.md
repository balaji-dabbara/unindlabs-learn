---
contentType: lesson
lessonId: lesson-issue-tracking
pathId: path-2
moduleId: module-project-execution
title: Issue tracking
objectives:
  - Writing issues with context and acceptance criteria
  - 'Labels, milestones and project boards'
  - Linking pull requests to issues
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Issue tracking

Module: [Project execution](../modules/module-project-execution.md)

_Where this fits: After agile sprints, this lesson moves to issue tracking so you can apply the previous concept with more depth and better engineering judgment._

Issues are how a team knows what to do, who is doing it and what done means. Clear issues prevent wasted work.

## Key concepts

- Writing issues with context and acceptance criteria
- Labels, milestones and project boards
- Linking pull requests to issues

## Diagram

**Issue Tracking.** Writing issues with context and acceptance criteria; Labels, milestones and project boards

```mermaid
stateDiagram-v2
[*] --> Backlog: issue has context and acceptance criteria
Backlog --> Ready: refined, sized and prioritised
Ready --> InProgress: assigned and started
InProgress --> Review: pull request linked
Review --> Done: checks and acceptance pass
Review --> InProgress: changes requested
Backlog --> Closed: duplicate or no longer needed
```

## In the real world

_Real products are simplified here to show the idea._

### Making a backlog issue actionable

A ‘search is broken’ report becomes an issue with the failing query, expected matching behaviour, a reproduction step and an acceptance test. The pull request links the issue, so the board can show whether the fix is in progress, under review or complete.

## Try it

Write five backlog issues for your capstone with acceptance criteria, labels and owners, and set up a project board.

## Common mistakes

- Issues with only a title
- Work happening outside the tracker

## Check your understanding

1. What makes an issue actionable?
2. Why link pull requests to issues?

## Learn more from official sources

- [GitHub Issues (GitHub Docs)](https://docs.github.com/en/issues)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** issue tracking, project execution, issue tracking best practices, issue tracking design patterns, issue tracking trade-offs, issue tracking implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [OWASP](https://owasp.org/)

Next: the module lab, [Sprint zero](../exercises/exercise-project-execution.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/issue-tracking>
