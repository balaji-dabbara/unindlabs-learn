---
contentType: lesson
lessonId: lesson-lists
pathId: path-1
moduleId: module-working-with-data
title: Lists
objectives:
  - 'Adding, removing and finding items'
  - Counting with `Count`
  - Sorting and looping over a list
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Lists

Module: [Working with data](../modules/module-working-with-data.md)

_Where this fits: Arrays have a fixed size. Lists can grow and shrink, which suits most real data, such as a basket or a to-do list._

A `List<T>` is like an array that can grow and shrink. It is the collection you will use most often.

## Key concepts

- Adding, removing and finding items
- Counting with `Count`
- Sorting and looping over a list

## Diagram

**A list grows and shrinks.** Unlike an array, a list can add and remove items. Items after a removed one move up.

```mermaid
flowchart LR
  l1["List<br/>Maths, Physics"]
  add["Add Chemistry"]
  l2["List<br/>Maths, Physics, Chemistry"]
  remove["Remove Physics"]
  l3["List<br/>Maths, Chemistry"]
  l1 --> add --> l2 --> remove --> l3
  class l1,l2,l3 data
  class add,remove service
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## In the real world

_Real products are simplified here to show the idea._

### A shopping basket

Baskets grow and shrink as you add and remove items, so lists suit them.

```csharp
var basket = new List<string> { "Rice", "Dal" };
basket.Add("Curd");
basket.Remove("Dal");
Console.WriteLine(string.Join(", ", basket)); // Rice, Curd
Console.WriteLine(basket.Count);              // 2
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Build a to-do list in the console: add items, remove one by number, and print the list after each change.

## Common mistakes

- Changing a list while looping over it with `foreach`
- Removing by index after the list has shifted

## Check your understanding

1. How is a list different from an array?
2. Why can you not remove items inside a `foreach` over the same list?

## Learn more from official sources

- [List<T> class (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1)

Next: the module lab, [Class marks register](../exercises/exercise-working-with-data.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/lists>
