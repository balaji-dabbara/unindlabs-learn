---
contentType: lesson
lessonId: lesson-collections-arrays-lists-and-dictionaries
pathId: path-1
moduleId: module-programming-foundations-with-csharp
title: 'Collections: arrays, lists and dictionaries'
objectives:
  - 'Arrays for a fixed number of items, `List<T>` for a growing list'
  - '`Dictionary<TKey, TValue>` for looking things up by a key, such as a student name'
  - 'Looping over collections with `foreach`, and adding, removing and finding items'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Collections: arrays, lists and dictionaries

Module: [Programming foundations with C#](../modules/module-programming-foundations-with-csharp.md)

Real programs handle many values at once. Collections hold groups of data, and choosing the right one makes code simpler and faster.

## Key concepts

- Arrays for a fixed number of items, `List<T>` for a growing list
- `Dictionary<TKey, TValue>` for looking things up by a key, such as a student name
- Looping over collections with `foreach`, and adding, removing and finding items

## Try it

Store five students and their marks in a `Dictionary<string, int>`. Print every student, find the highest mark, and look up one student by name, handling the case where the name is missing.

## Common mistakes

- Changing a list while looping over it with `foreach`, which throws an exception
- Reading a dictionary key that may not exist; use `TryGetValue`

## Check your understanding

1. When is a dictionary a better choice than a list?
2. What happens if you access index 5 of an array with five items?

## Learn more from official sources

- [Collections in .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/standard/collections/)

Next: the module lab, [Gradebook calculator](../exercises/exercise-programming-foundations-with-csharp.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/collections-arrays-lists-and-dictionaries>
