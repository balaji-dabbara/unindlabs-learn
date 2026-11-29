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

## Diagram

**Where your changes live in Git.** Edits start in the working directory. git add stages them, git commit records them in local history, and git push shares them on GitHub.

```mermaid
flowchart LR
  work["Working directory<br/>your edits"]
  stage[["Staging area"]]
  local[("Local repository<br/>commit history")]
  remote["GitHub<br/>remote repository"]
  work -->|"git add"| stage
  stage -->|"git commit"| local
  local -->|"git push"| remote
  remote -.->|"git pull"| work
  class work client
  class stage queue
  class local data
  class remote external
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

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
