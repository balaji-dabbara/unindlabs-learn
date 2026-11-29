---
contentType: exercise
exerciseId: exercise-developer-setup-and-git
pathId: path-1
moduleId: module-developer-setup-and-git
title: Set up your workbench
task: 'Prepare the machine and repository you will use for the whole path, and prove the workflow works end to end.'
acceptanceCriteria:
  - The repository is shared with your mentor and has at least three commits with descriptive messages.
  - '`dotnet run` works from a fresh clone by following only the README.'
  - 'No build output (`bin/`, `obj/`) is committed.'
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Set up your workbench

Module: [Developer setup & Git](../modules/module-developer-setup-and-git.md)

Prepare the machine and repository you will use for the whole path, and prove the workflow works end to end.

## Tasks

1. Install the .NET SDK, VS Code and Git, and record each version from the terminal in SETUP.md.
2. Create a GitHub repository with a README and a .gitignore for .NET.
3. Create a console project with `dotnet new console`, run it, and commit it in small commits with clear messages.
4. Push to GitHub and check in the browser that every file you expect is there.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The repository is shared with your mentor and has at least three commits with descriptive messages.
- `dotnet run` works from a fresh clone by following only the README.
- No build output (`bin/`, `obj/`) is committed.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add a GitHub profile README that links to this repository.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/developer-setup-and-git>
