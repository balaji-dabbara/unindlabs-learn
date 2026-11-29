---
contentType: lesson
lessonId: lesson-object-oriented-design
pathId: path-2
moduleId: module-professional-csharp-and-net
title: Object-oriented design
objectives:
  - 'Classes, records and interfaces, and when to use each'
  - 'Encapsulation: keeping state private and exposing behaviour'
  - 'Composition over inheritance, and dependency injection for testability'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Object-oriented design

Module: [Professional C# and .NET](../modules/module-professional-csharp-and-net.md)

Object-oriented design organises code around objects that hold data and behaviour together. Done well, it keeps business rules in one place and makes change safe.

## Key concepts

- Classes, records and interfaces, and when to use each
- Encapsulation: keeping state private and exposing behaviour
- Composition over inheritance, and dependency injection for testability

## Try it

Model a loan in a library: a `Loan` class that enforces its own rules (no return before borrow, fines after the due date). Write the rules as methods, not as code scattered across `Program.cs`.

## Common mistakes

- Classes that are only bags of public properties, with the rules elsewhere
- Deep inheritance trees that are hard to change

## Check your understanding

1. Why prefer composition over inheritance?
2. What does encapsulation protect you from?

## Learn more from official sources

- [Object-oriented programming in C# (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/object-oriented/)

Next: the module lab, [Library domain model](../exercises/exercise-professional-csharp-and-net.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/object-oriented-design>
