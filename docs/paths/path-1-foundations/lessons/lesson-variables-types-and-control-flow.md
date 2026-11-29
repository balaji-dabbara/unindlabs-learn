---
contentType: lesson
lessonId: lesson-variables-types-and-control-flow
pathId: path-1
moduleId: module-programming-foundations-with-csharp
title: 'Variables, types and control flow'
objectives:
  - 'Common types: `int`, `double`, `bool`, `string`, and converting between them safely with `TryParse`'
  - 'Decisions with `if`, `else if`, `else` and `switch`'
  - 'Repetition with `for`, `while` and `foreach` loops'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Variables, types and control flow

Module: [Programming foundations with C#](../modules/module-programming-foundations-with-csharp.md)

Variables store values, types say what kind of value they hold, and control flow decides which code runs. These are the building blocks of every program you will write.

## Key concepts

- Common types: `int`, `double`, `bool`, `string`, and converting between them safely with `TryParse`
- Decisions with `if`, `else if`, `else` and `switch`
- Repetition with `for`, `while` and `foreach` loops

## Try it

Write a program that reads a mark from 0 to 100 and prints a grade band (A to F), rejecting invalid input. Then extend it to repeat until the user types `q`.

## Common mistakes

- Using `int.Parse` on user input, which crashes on bad input; prefer `int.TryParse`
- Off-by-one errors in loop conditions, such as `<=` instead of `<`

## Check your understanding

1. Why does C# care about types?
2. When would you choose a `while` loop over a `for` loop?

## Learn more from official sources

- [Get started with C# (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/paths/get-started-c-sharp-part-1/)

Next: the module lab, [Gradebook calculator](../exercises/exercise-programming-foundations-with-csharp.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/variables-types-and-control-flow>
