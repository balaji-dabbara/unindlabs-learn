---
contentType: lesson
lessonId: lesson-how-software-works
pathId: path-1
moduleId: module-programming-foundations-with-csharp
title: How software works
objectives:
  - 'Source code, compilation and running: how C# becomes an executable program'
  - 'Input, processing and output as the shape of most programs'
  - 'Memory, the file system and the network as places where data lives'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: How software works

Module: [Programming foundations with C#](../modules/module-programming-foundations-with-csharp.md)

Every program takes input, processes it and produces output. Understanding how source code becomes something a computer runs helps you reason about errors and performance instead of guessing.

## Key concepts

- Source code, compilation and running: how C# becomes an executable program
- Input, processing and output as the shape of most programs
- Memory, the file system and the network as places where data lives

## Diagram

**From source code to a running program.** You write C# source code. The .NET SDK compiles it, and the runtime runs it: taking input, processing it and producing output.

```mermaid
flowchart LR
  you(["You"])
  source["C# source code<br/>Program.cs"]
  sdk[".NET SDK<br/>compiler"]
  runtime[".NET runtime<br/>runs the program"]
  input["Input<br/>keyboard, files"]
  output[("Output<br/>screen, files")]
  you -->|"write"| source
  source -->|"dotnet build"| sdk
  sdk -->|"dotnet run"| runtime
  input -.-> runtime
  runtime --> output
  class you user
  class source client
  class sdk,runtime service
  class input external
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

## Try it

Write a program that asks for two numbers and prints their sum. Draw a simple diagram of the input, processing and output, and note what happens if the user types a word instead of a number.

## Common mistakes

- Assuming the computer understands intent: it does exactly what the code says
- Skipping the plan and starting to type before you know the steps

## Check your understanding

1. What happens between writing C# code and the program running?
2. Name the input, processing and output of a calculator app.

## Learn more from official sources

- [C# documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/)

Next: the module lab, [Gradebook calculator](../exercises/exercise-programming-foundations-with-csharp.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/how-software-works>
