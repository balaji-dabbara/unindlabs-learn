---
contentType: lesson
lessonId: lesson-git
pathId: path-1
moduleId: module-developer-setup
title: Git
objectives:
  - 'The working directory, the staging area and commits'
  - Small commits with messages that explain why
  - Reading history with `git log` and changes with `git diff`
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Git

Module: [Developer setup](../modules/module-developer-setup.md)

_Where this fits: You can now create and run programs in C# and Python. Before you write more, you need a way to save each working step, which is the job of Git._

Git records the history of your project as a series of commits, so you can see what changed and undo mistakes. Every professional team uses it.

## Key concepts

- The working directory, the staging area and commits
- Small commits with messages that explain why
- Reading history with `git log` and changes with `git diff`

## Diagram

**Where your changes live in Git.** Edits start in the working directory. git add stages them and git commit records them in the project history.

```mermaid
flowchart LR
  work["Working directory<br/>your edits"]
  stage[["Staging area"]]
  history[("Commit history")]
  work -->|"git add"| stage
  stage -->|"git commit"| history
  history -.->|"git checkout"| work
  class work client
  class stage queue
  class history data
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## In the real world

_Real products are simplified here to show the idea._

### Your first repository

Every Git project starts like this.

```bash
git init
git add Program.cs
git commit -m "Add hello world program"
git log --oneline
```

**Try it yourself:**

1. Open a terminal: PowerShell on Windows, Terminal on macOS.
2. Run the commands one line at a time and read the output of each.

### Open-source at scale

Large projects such as Linux, .NET and VS Code are developed in Git by thousands of contributors, each change recorded as a commit with an author and a message.

## Try it

Initialise a repository, make three small changes and commit each with a clear message. Explain each commit using `git log --oneline` and `git diff HEAD~1`.

## Common mistakes

- One huge commit with everything in it
- Committing build output instead of adding a `.gitignore`

## Check your understanding

1. What is the staging area for?
2. What makes a commit message useful?

## Learn more from official sources

- [About Git (GitHub Docs)](https://docs.github.com/en/get-started/using-git/about-git)
- [Pro Git book](https://git-scm.com/book/en/v2)

## Explore further

**Everyday Git commands**

| Command | What it does |
| --- | --- |
| `git status` | Show what changed and what is staged |
| `git add <file>` | Stage a change for the next commit |
| `git commit -m "..."` | Save the staged changes with a message |
| `git log --oneline` | List commits, one per line |
| `git diff` | Show line-by-line changes not yet staged |

**Words to search for:** repository, commit, staging area, diff, `.gitignore`, HEAD, revert vs reset, Conventional Commits.

**Further reading:**

- [Git cheat sheet (GitHub Education)](https://education.github.com/git-cheat-sheet-education.pdf)
- [Ignoring files (GitHub Docs)](https://docs.github.com/en/get-started/git-basics/ignoring-files)
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [Learn Git Branching (interactive)](https://learngitbranching.js.org/)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/git>
