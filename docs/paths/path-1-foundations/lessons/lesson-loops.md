---
contentType: lesson
lessonId: lesson-loops
pathId: path-1
moduleId: module-programming-fundamentals
title: Loops
objectives:
  - '`for` when you know how many times'
  - '`while` when you repeat until a condition changes'
  - '`foreach` for every item in a collection'
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Loops

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Decisions let a program choose. Loops let it repeat, which is the other arrow shape you drew in flowcharts._

Loops repeat code, so a program can process many items or keep going until something happens.

## Key concepts

- `for` when you know how many times
- `while` when you repeat until a condition changes
- `foreach` for every item in a collection

## Diagram

**A loop that runs until the user stops.** The loop repeats its body while the condition is true, then the program carries on after it.

```mermaid
flowchart TB
  start["count = 0"]
  read["Read input"]
  quit{"Input is q?"}
  add["Add mark,<br/>count = count + 1"]
  done(["Print count and average"])
  start --> read --> quit
  quit -->|"no"| add --> read
  quit -->|"yes"| done
  class start,add service
  class read client
  class done user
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

### Processing every order

A restaurant dashboard loops over the day’s orders to total the sales.

```csharp
decimal[] orders = { 240m, 180m, 560m };
decimal total = 0;
foreach (decimal order in orders)
{
    total += order;
}
Console.WriteLine($"Today: ₹{total}");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write a program that keeps reading marks until the user types `q`, then prints how many were entered and their average.

## Common mistakes

- Infinite loops that never stop
- Off-by-one errors such as `<=` instead of `<`

## Check your understanding

1. When would you choose `while` over `for`?
2. What causes an infinite loop?

## Learn more from official sources

- [Iteration statements (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/iteration-statements)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/loops>
