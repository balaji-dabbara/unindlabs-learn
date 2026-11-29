---
contentType: lesson
lessonId: lesson-git-basics-commits-and-history
pathId: path-1
moduleId: module-developer-setup-and-git
title: 'Git basics: commits and history'
objectives:
  - 'The working directory, the staging area and commits: `git status`, `git add`, `git commit`'
  - 'Writing small commits with clear messages that say why, not just what'
  - Reading history with `git log` and comparing changes with `git diff`
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Git basics: commits and history

Module: [Developer setup & Git](../modules/module-developer-setup-and-git.md)

Git records the history of your project as a series of commits. Every professional team uses it, and you will use it from your first program so that you can always see what changed and undo mistakes.

## Key concepts

- The working directory, the staging area and commits: `git status`, `git add`, `git commit`
- Writing small commits with clear messages that say why, not just what
- Reading history with `git log` and comparing changes with `git diff`

## Try it

Initialise a repository, make three separate small changes and commit each one with a clear message. Then use `git log --oneline` and `git diff HEAD~1` to explain what each commit changed.

## Common mistakes

- One huge commit with everything in it, which is impossible to review or undo safely
- Committing generated files such as `bin/` and `obj/` instead of adding a `.gitignore`

## Check your understanding

1. What is the staging area for?
2. What makes a commit message useful to someone reading it months later?

## Learn more from official sources

- [Pro Git book](https://git-scm.com/book/en/v2)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup-and-git.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/git-basics-commits-and-history>
