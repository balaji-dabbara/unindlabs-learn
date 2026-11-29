---
contentType: lesson
lessonId: lesson-input-process-output
pathId: path-1
moduleId: module-problem-solving
title: 'Input, process, output'
objectives:
  - 'Inputs: what the program receives and from where'
  - 'Processing: the rules and calculations'
  - 'Outputs: what the program shows, saves or sends'
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Input, process, output

Module: [Problem solving](../modules/module-problem-solving.md)

_Where this fits: Once a problem is in steps, it helps to see its shape. Almost every program follows the same one: input, process, output._

Almost every program follows the same shape: take input, process it, produce output. Naming each part makes any problem easier to solve.

## Key concepts

- Inputs: what the program receives and from where
- Processing: the rules and calculations
- Outputs: what the program shows, saves or sends

## Diagram

**Input, process, output.** Almost every program takes input, processes it with rules and produces output.

```mermaid
flowchart LR
  input["Input<br/>bill total, number of friends"]
  process["Process<br/>check input, divide, round"]
  output["Output<br/>each person pays"]
  input --> process --> output
  class input client
  class process service
  class output data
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

### Splitting a bill

Input, process and output are easy to see in a small program.

```csharp
// Input
decimal total = 1250m;
int people = 4;

// Process
decimal share = Math.Round(total / people, 2);

// Output
Console.WriteLine($"Each person pays ₹{share}");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

For a bill-splitting app, write the inputs, the processing steps and the outputs in a three-column table.

## Common mistakes

- Forgetting invalid inputs
- Mixing input handling with calculations

## Check your understanding

1. What are the inputs and outputs of a calculator?
2. Where should validation happen in input, process, output?

## Learn more from official sources

- [Introduction to .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/introduction)

## Explore further

**Input, process and output in apps you know**

| App | Input | Process | Output |
| --- | --- | --- | --- |
| Calculator | Two numbers and an operator | Do the arithmetic | The result |
| Maps | Start and destination | Find the fastest route | Directions and time |
| Payments app | Amount and receiver | Check balance, transfer money | Receipt and new balance |

**Words to search for:** IPO model, standard input, validation, transformation, side effect, pure function, data flow.

**Further reading:**

- [IPO model (Wikipedia)](https://en.wikipedia.org/wiki/IPO_model)
- [Read input in a console app (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/api/system.console.readline)
- [Input and output in Python (Python tutorial)](https://docs.python.org/3/tutorial/inputoutput.html)

Next: the module lab, [Plan before you code](../exercises/exercise-problem-solving.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/input-process-output>
