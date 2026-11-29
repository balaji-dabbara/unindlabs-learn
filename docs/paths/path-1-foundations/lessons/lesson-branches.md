---
contentType: lesson
lessonId: lesson-branches
pathId: path-1
moduleId: module-github-workflow
title: Branches
objectives:
  - Creating and switching branches with `git switch -c`
  - Keeping branches small and short-lived
  - Naming branches after the issue they solve
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Branches

Module: [GitHub workflow](../modules/module-github-workflow.md)

_Where this fits: Milestones 2 to 4 built software on your own. Milestone 5 is about building it with a team, starting with branches, which let several people work at once._

Branches let you work on a change without disturbing `main`, so several people can work at once safely.

## Key concepts

- Creating and switching branches with `git switch -c`
- Keeping branches small and short-lived
- Naming branches after the issue they solve

## Diagram

**Working on a branch.** A feature branch keeps your work separate until it is reviewed and merged back into main.

```mermaid
gitGraph
  commit id: "start"
  commit id: "readme"
  branch feature/add-task
  checkout feature/add-task
  commit id: "add form"
  commit id: "validate input"
  checkout main
  commit id: "fix typo"
  merge feature/add-task id: "merge PR"
```

## In the real world

_Real products are simplified here to show the idea._

### A feature branch

Work on a branch, then open a pull request.

```bash
git switch -c feature/add-due-dates
# edit, then commit
git commit -am "Add due dates to tasks"
git push -u origin feature/add-due-dates
```

**Try it yourself:**

1. Open a terminal: PowerShell on Windows, Terminal on macOS.
2. Run the commands one line at a time and read the output of each.

## Try it

Create a branch for a small feature, commit to it, switch back to `main` and see that `main` is unchanged.

## Common mistakes

- Working directly on `main`
- Branches that live for weeks and drift far from `main`

## Check your understanding

1. Why not commit straight to `main`?
2. What makes a good branch name?

## Learn more from official sources

- [Source control in VS Code](https://code.visualstudio.com/docs/sourcecontrol/overview)
- [Pro Git book](https://git-scm.com/book/en/v2)

Next: the module lab, [Review swap](../exercises/exercise-github-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/branches>
