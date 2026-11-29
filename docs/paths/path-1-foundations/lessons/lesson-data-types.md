---
contentType: lesson
lessonId: lesson-data-types
pathId: path-1
moduleId: module-programming-fundamentals
title: Data types
objectives:
  - 'Common types: `int`, `double`, `decimal`, `bool`, `string`'
  - Converting text input to numbers safely with `TryParse`
  - Choosing `decimal` for money
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data types

Module: [Programming fundamentals](../modules/module-programming-fundamentals.md)

_Where this fits: Every variable holds a particular kind of value. Data types say which kind, and choosing the right one prevents a whole class of bugs._

Every value has a type, such as a number, text or true/false. Types tell C# what you can do with a value and catch many mistakes early.

## Key concepts

- Common types: `int`, `double`, `decimal`, `bool`, `string`
- Converting text input to numbers safely with `TryParse`
- Choosing `decimal` for money

## Diagram

**Choosing a data type.** Pick the type that matches the value: whole numbers, decimals, money, text or true and false.

```mermaid
flowchart TB
  value{"What kind of value?"}
  int["int<br/>count of students: 42"]
  double["double<br/>temperature: 36.6"]
  decimal["decimal<br/>price: 199.99"]
  string["string<br/>name: Asha"]
  bool["bool<br/>passed: true"]
  value -->|"whole number"| int
  value -->|"measurement"| double
  value -->|"money"| decimal
  value -->|"text"| string
  value -->|"yes or no"| bool
  class int,double,decimal,string,bool data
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

### Money needs decimal

Banking and shopping apps never use `double` for money, because it cannot store values like 0.1 exactly.

```csharp
double d = 0.1 + 0.2;   // 0.30000000000000004
decimal m = 0.1m + 0.2m; // 0.3

if (int.TryParse(Console.ReadLine(), out int quantity))
    Console.WriteLine($"You ordered {quantity}");
else
    Console.WriteLine("Please enter a whole number");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Read a price and a quantity from the console, convert them safely, and print the total using the right types.

## Common mistakes

- Using `double` for money and getting rounding errors
- Using `int.Parse` on user input, which crashes on bad input

## Check your understanding

1. Why use `decimal` for money?
2. What does `TryParse` protect you from?

## Learn more from official sources

- [Built-in types (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/built-in-types)

Next: the module lab, [Grade band calculator](../exercises/exercise-programming-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/data-types>
