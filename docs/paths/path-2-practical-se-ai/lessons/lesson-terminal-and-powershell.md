---
contentType: lesson
lessonId: lesson-terminal-and-powershell
pathId: path-2
moduleId: module-developer-tooling
title: Terminal & PowerShell
objectives:
  - 'Commands, pipelines and objects in PowerShell'
  - Writing scripts with parameters and error checks
  - Exit codes and why scripts must fail loudly
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Terminal & PowerShell

Module: [Developer tooling](../modules/module-developer-tooling.md)

PowerShell is a powerful shell and scripting language. Scripting repetitive tasks makes setup and builds repeatable for the whole team.

## Key concepts

- Commands, pipelines and objects in PowerShell
- Writing scripts with parameters and error checks
- Exit codes and why scripts must fail loudly

## Try it

Write a PowerShell script that checks the .NET SDK, Git and Node versions, prints a clear pass or fail for each and exits with a non-zero code if anything is missing.

## Common mistakes

- Scripts that keep going after an error
- Hard-coded paths that only work on your machine

## Check your understanding

1. Why should a script return a non-zero exit code on failure?
2. How does a PowerShell pipeline differ from a text pipeline?

## Learn more from official sources

- [PowerShell documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/)

Next: the module lab, [Script your setup](../exercises/exercise-developer-tooling.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/terminal-and-powershell>
