---
contentType: lesson
lessonId: lesson-conditions
pathId: path-1
moduleId: module-programming-fundamentals
title: Conditions
objectives:
  - '`if`, `else if` and `else`'
  - 'Comparison and logical operators: `==`, `<`, `&&`, `||`'
  - '`switch` for choosing between many cases'
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Conditions

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: With values stored in typed variables, programs can make decisions about them. Conditions are the decision diamonds from your flowcharts, written in C#._

Conditions let a program make decisions: do one thing if something is true, and another if it is not.

## Key concepts

- `if`, `else if` and `else`
- Comparison and logical operators: `==`, `<`, `&&`, `||`
- `switch` for choosing between many cases

## Diagram

**Choosing a grade band.** Conditions are checked in order. The first one that is true decides which code runs.

```mermaid
flowchart TB
  mark["Read mark"]
  a{"mark >= 80?"}
  b{"mark >= 60?"}
  c{"mark >= 40?"}
  ga(["A"])
  gb(["B"])
  gc(["C"])
  gf(["F"])
  mark --> a
  a -->|"yes"| ga
  a -->|"no"| b
  b -->|"yes"| gb
  b -->|"no"| c
  c -->|"yes"| gc
  c -->|"no"| gf
  class mark client
  class ga,gb,gc,gf user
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

### Free delivery over ₹199

Food and shopping apps decide delivery fees with conditions like this.

```csharp
decimal basket = 240m;
decimal delivery = basket >= 199m ? 0m : 30m;

string band = 72 switch
{
    >= 80 => "A",
    >= 60 => "B",
    >= 40 => "C",
    _ => "F"
};
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write a program that prints a grade band from a mark, handling every boundary correctly.

## Common mistakes

- Overlapping conditions in the wrong order
- Using `=` instead of `==`

## Check your understanding

1. When would you use `switch` instead of `if`?
2. What does `&&` mean?

## Learn more from official sources

- [Selection statements (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/statements/selection-statements)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/conditions>
