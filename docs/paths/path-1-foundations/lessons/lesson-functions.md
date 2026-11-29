---
contentType: lesson
lessonId: lesson-functions
pathId: path-1
moduleId: module-programming-fundamentals
title: Functions
objectives:
  - Parameters are inputs; the return value is the output
  - Each function does one clear job
  - Names are verbs that say what the function does
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Functions

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Your programs can now store, decide and repeat. Functions let you name a piece of that logic and reuse it, which keeps programs readable as they grow._

Functions (methods in C#) give a name to a piece of logic so you can reuse and test it. Small functions make programs easier to read and change.

## Key concepts

- Parameters are inputs; the return value is the output
- Each function does one clear job
- Names are verbs that say what the function does

## Diagram

**Inside a function.** A function takes inputs as parameters, does one job and returns a result to the code that called it.

```mermaid
flowchart LR
  caller["Main program"]
  fn["CalculateAverage(marks)"]
  body["Add the marks,<br/>divide by the count"]
  result["returns 72.5"]
  caller -->|"marks"| fn --> body --> result
  result -.->|"average"| caller
  class caller client
  class fn,body service
  class result data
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

### A reusable function

One function, called from many places, with one clear job.

```csharp
static decimal DeliveryFee(decimal basket) =>
    basket >= 199m ? 0m : 30m;

Console.WriteLine(DeliveryFee(240m)); // 0
Console.WriteLine(DeliveryFee(150m)); // 30
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Split a long program into at least three functions under 20 lines each, and check the output is unchanged.

## Common mistakes

- Functions that both calculate and print
- Copying code instead of calling a function

## Check your understanding

1. What makes a function easy to test?
2. What are parameters?

## Learn more from official sources

- [Methods (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/methods)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/functions>
