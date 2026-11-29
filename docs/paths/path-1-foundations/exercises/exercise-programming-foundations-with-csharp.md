---
contentType: exercise
exerciseId: exercise-programming-foundations-with-csharp
pathId: path-1
moduleId: module-programming-foundations-with-csharp
title: Gradebook calculator
task: 'Write a console program that reads marks for a class and reports results, using functions and collections instead of one long block of code.'
acceptanceCriteria:
  - 'The program handles empty input, invalid numbers and out-of-range marks without crashing.'
  - No function is longer than about 25 lines.
  - Results are correct for the sample of five students listed in the README.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Gradebook calculator

Module: [Programming foundations with C#](../modules/module-programming-foundations-with-csharp.md)

Write a console program that reads marks for a class and reports results, using functions and collections instead of one long block of code.

## Tasks

1. Read student names and marks from the console until the user enters a blank line.
2. Store them in a list or dictionary and calculate the average, highest and lowest mark.
3. Put each calculation in its own function with a clear name.
4. Reject invalid input (not a number, or outside 0 to 100) with a helpful message instead of crashing.
5. Step through one calculation in the debugger and write down what you observed in NOTES.md.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The program handles empty input, invalid numbers and out-of-range marks without crashing.
- No function is longer than about 25 lines.
- Results are correct for the sample of five students listed in the README.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Load marks from a CSV file as well as from the console.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/programming-foundations-with-csharp>
