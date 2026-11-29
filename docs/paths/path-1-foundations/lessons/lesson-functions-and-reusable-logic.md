---
contentType: lesson
lessonId: lesson-functions-and-reusable-logic
pathId: path-1
moduleId: module-programming-foundations-with-csharp
title: Functions and reusable logic
objectives:
  - 'Parameters and return values: inputs and outputs of a method'
  - 'Single responsibility: each method does one clear thing'
  - 'Naming methods with verbs that say what they do, such as `CalculateAverage`'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Functions and reusable logic

Module: [Programming foundations with C#](../modules/module-programming-foundations-with-csharp.md)

Functions (methods in C#) give a name to a piece of logic so that you can reuse it and test it. Breaking a program into small functions makes it easier to read, change and debug.

## Key concepts

- Parameters and return values: inputs and outputs of a method
- Single responsibility: each method does one clear thing
- Naming methods with verbs that say what they do, such as `CalculateAverage`

## Try it

Take a long program you wrote earlier and split it into at least three methods, each under 20 lines. Check the program still gives the same output for the same input.

## Common mistakes

- Methods that both calculate and print, which makes them hard to reuse and test
- Duplicating code instead of extracting a method

## Check your understanding

1. What makes a method easy to test?
2. How do you decide when to split code into a new method?

## Learn more from official sources

- [Tour of C# (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/)

Next: the module lab, [Gradebook calculator](../exercises/exercise-programming-foundations-with-csharp.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/functions-and-reusable-logic>
