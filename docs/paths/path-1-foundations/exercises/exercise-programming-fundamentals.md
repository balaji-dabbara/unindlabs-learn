---
contentType: exercise
exerciseId: exercise-programming-fundamentals
pathId: path-1
moduleId: module-programming-fundamentals
title: Grade band calculator
task: 'Turn your planning skills into a working C# program built from small functions, then prove the logic carries over by porting it to Python.'
acceptanceCriteria:
  - 'The program never crashes on bad input, in either language.'
  - 'Boundary marks (0, 39, 40, 100) give the same, correct bands in C# and in Python.'
  - No function is longer than about 25 lines.
  - The README lists three differences you noticed between the C# and Python versions.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Grade band calculator

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

Turn your planning skills into a working C# program built from small functions, then prove the logic carries over by porting it to Python.

## Tasks

1. Read a mark from 0 to 100 and print a grade band from A to F.
2. Reject invalid input with `int.TryParse` and a helpful message.
3. Repeat until the user types `q`, then print how many marks were entered.
4. Put the grade logic in its own function and call it from the loop.
5. Write the same grade function in Python (`grade.py`), using `try`/`except ValueError` for bad input.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- The program never crashes on bad input, in either language.
- Boundary marks (0, 39, 40, 100) give the same, correct bands in C# and in Python.
- No function is longer than about 25 lines.
- The README lists three differences you noticed between the C# and Python versions.

## Estimated time

About 2 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add an option to show the average of all marks entered, in both versions.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/foundations/labs/programming-fundamentals>
