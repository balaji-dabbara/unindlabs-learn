---
contentType: lesson
lessonId: lesson-variables
pathId: path-1
moduleId: module-programming-fundamentals
title: Variables
objectives:
  - Declaring variables with a type or `var`
  - Assigning and updating values
  - Naming variables after what they mean
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Variables

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Your plans are ready to become C#. The first building block is the variable, a named place to keep the values your plan works with._

A variable is a named place to store a value that your program can read and change. Good names make code easy to understand.

## Key concepts

- Declaring variables with a type or `var`
- Assigning and updating values
- Naming variables after what they mean

## Diagram

**Variables as labelled boxes.** A variable is a named place that holds a value. Assigning a new value replaces the old one.

```mermaid
flowchart LR
  name["name<br/>Asha"]
  age["age<br/>19"]
  marks["marks<br/>72"]
  update["marks = marks + 5"]
  newmarks["marks<br/>77"]
  marks --> update --> newmarks
  class name,age,marks data
  class update service
  class newmarks data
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

### Variables in C#

Each variable has a name, a type and a value that can change.

```csharp
string name = "Asha";
int age = 19;
int marks = 72;
marks = marks + 5; // now 77
Console.WriteLine($"{name} ({age}) scored {marks}");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write a program that stores a student’s name, age and marks in variables, updates the marks and prints a summary.

## Common mistakes

- Names like `x` or `temp` that hide meaning
- Using a variable before giving it a value

## Check your understanding

1. What does a variable store?
2. What makes a variable name good?

## Learn more from official sources

- [Tour of C# (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/variables>
