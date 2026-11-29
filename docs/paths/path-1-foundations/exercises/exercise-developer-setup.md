---
contentType: exercise
exerciseId: exercise-developer-setup
pathId: path-1
moduleId: module-developer-setup
title: Set up your workbench
task: 'Prepare the machine and accounts you will use for the whole path, and prove they work together.'
acceptanceCriteria:
  - SETUP.md lists the tool versions and the commands you ran.
  - '`dotnet run` and `python hello.py` work from a fresh clone by following only the README.'
  - 'No build output or environments (`bin/`, `obj/`, `.venv/`) are committed.'
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Set up your workbench

Module: [Developer setup](../modules/module-developer-setup.md)

Prepare the machine and accounts you will use for the whole path, and prove they work together.

## Tasks

1. Install VS Code, the .NET SDK, Python and Git, and record each version from the terminal in SETUP.md.
2. Create a GitHub account if you do not have one, and set your Git name and email.
3. Create a console project with `dotnet new console`, run it and commit it.
4. Add `hello.py` that prints a greeting, run it with `python hello.py` and commit it.
5. Push both to a new GitHub repository and check every file is there in the browser.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- SETUP.md lists the tool versions and the commands you ran.
- `dotnet run` and `python hello.py` work from a fresh clone by following only the README.
- No build output or environments (`bin/`, `obj/`, `.venv/`) are committed.

## Estimated time

About 2 h 15 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add a GitHub profile README that links to the repository.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/developer-setup>
