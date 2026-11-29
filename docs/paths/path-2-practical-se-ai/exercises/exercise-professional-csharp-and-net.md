---
contentType: exercise
exerciseId: exercise-professional-csharp-and-net
pathId: path-2
moduleId: module-professional-csharp-and-net
title: Library domain model
task: Model a small domain in idiomatic C# and prove its rules with tests.
acceptanceCriteria:
  - Every business rule is covered by a passing test.
  - 'No duplicated logic, and no method longer than about 30 lines.'
  - The code passes `dotnet format` and builds with no warnings.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Library domain model

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

Model a small domain in idiomatic C# and prove its rules with tests.

## Tasks

1. Model books, members and loans as classes with clear responsibilities.
2. Use LINQ to answer three questions, such as overdue loans, most borrowed books and members with fines.
3. Handle errors consistently, with exceptions or result types.
4. Write unit tests for the rules: loan limits, fines and returns.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every business rule is covered by a passing test.
- No duplicated logic, and no method longer than about 30 lines.
- The code passes `dotnet format` and builds with no warnings.

## Estimated time

About 2 h 45 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Load the data asynchronously from a JSON file.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/professional-csharp-and-net>
