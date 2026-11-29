---
contentType: lesson
lessonId: lesson-linting-and-formatting
pathId: path-2
moduleId: module-testing-and-quality
title: Linting & formatting
objectives:
  - '`dotnet format` and `.editorconfig`'
  - Roslyn analysers and treating warnings as errors
  - Running checks locally and in CI
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Linting & formatting

Module: [Testing & quality](../modules/module-testing-and-quality.md)

Linters and formatters catch mistakes and end style debates automatically, so reviews can focus on what matters.

## Key concepts

- `dotnet format` and `.editorconfig`
- Roslyn analysers and treating warnings as errors
- Running checks locally and in CI

## Try it

Add an `.editorconfig`, turn on analysers, fix every warning and make warnings fail the build.

## Common mistakes

- Suppressing warnings instead of fixing them
- Formatting rules that differ between teammates’ editors

## Check your understanding

1. What does an analyser catch that a compiler does not?
2. Why run the same checks in CI?

## Learn more from official sources

- [Code analysis in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/overview)

Next: the module lab, [Test the API](../exercises/exercise-testing-and-quality.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/linting-and-formatting>
