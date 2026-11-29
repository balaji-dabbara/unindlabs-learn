---
contentType: lesson
lessonId: lesson-arrays
pathId: path-1
moduleId: module-working-with-data
title: Arrays
objectives:
  - 'Creating arrays and reading items by index, starting at 0'
  - Looping over arrays with `for` and `foreach`
  - The length is fixed once created
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Arrays

Module: [Working with data](../modules/module-working-with-data.md)

_Where this fits: So far each variable has held one value. Real programs handle many values at once, and arrays are the simplest way to hold them._

An array holds a fixed number of values of the same type, each at a numbered position. It is the simplest collection.

## Key concepts

- Creating arrays and reading items by index, starting at 0
- Looping over arrays with `for` and `foreach`
- The length is fixed once created

## Diagram

**An array of seven temperatures.** An array has a fixed number of slots, numbered from 0. You read and write items by their index.

```mermaid
flowchart LR
  i0["[0]<br/>31"]
  i1["[1]<br/>33"]
  i2["[2]<br/>29"]
  i3["[3]<br/>35"]
  i4["[4]<br/>34"]
  i5["[5]<br/>30"]
  i6["[6]<br/>32"]
  i0 --- i1 --- i2 --- i3 --- i4 --- i5 --- i6
  class i0,i1,i2,i3,i4,i5,i6 data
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

### A week of temperatures

Arrays suit a fixed number of values, such as seven days.

```csharp
int[] temps = { 31, 33, 29, 35, 34, 30, 32 };
Console.WriteLine(temps[0]);        // Monday: 31
Console.WriteLine(temps.Length);    // 7
Console.WriteLine(temps.Max());     // 35
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Store seven daily temperatures in an array and print the highest, lowest and average.

## Common mistakes

- Reading index 7 of a seven-item array
- Expecting an array to grow

## Check your understanding

1. What is the index of the first item?
2. What happens if you read past the end of an array?

## Learn more from official sources

- [Arrays (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/arrays)

Next: the module lab, [Class marks register](../exercises/exercise-working-with-data.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/arrays>
