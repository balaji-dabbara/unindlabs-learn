---
contentType: lesson
lessonId: lesson-pseudocode
pathId: path-1
moduleId: module-problem-solving
title: Pseudocode
objectives:
  - 'Write steps in short, clear lines using words like IF, WHILE and REPEAT'
  - Keep one action per line
  - Turn each line into code afterwards
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Pseudocode

Module: [Problem solving](../modules/module-problem-solving.md)

_Where this fits: You can describe what a program takes in and gives out. Pseudocode lets you write the processing steps clearly, in plain language, before any syntax._

Pseudocode is a plain-language description of an algorithm. It lets you get the logic right before worrying about syntax.

## Key concepts

- Write steps in short, clear lines using words like IF, WHILE and REPEAT
- Keep one action per line
- Turn each line into code afterwards

## Diagram

**From pseudocode to C#.** Each line of pseudocode becomes one or a few lines of C#, so the logic is right before you worry about syntax.

```mermaid
flowchart LR
  p1["SET highest TO first mark"]
  p2["FOR EACH mark"]
  p3["IF mark > highest<br/>SET highest TO mark"]
  p4["PRINT highest"]
  code["C# code<br/>var highest = marks[0];<br/>foreach ... if ..."]
  p1 --> p2 --> p3 --> p4
  p4 -->|"translate"| code
  class p1,p2,p3,p4 client
  class code service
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

### Find the highest mark

Pseudocode first, then the same logic in C#.

```
SET highest TO the first mark
FOR EACH mark IN marks
    IF mark > highest THEN SET highest TO mark
PRINT highest
```

### The same logic in C#

Each pseudocode line becomes a line of code.

```csharp
int[] marks = { 72, 88, 65, 91, 54 };
int highest = marks[0];
foreach (int mark in marks)
{
    if (mark > highest) highest = mark;
}
Console.WriteLine(highest); // 91
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Write pseudocode for finding the highest mark in a list, then translate it line by line into C#.

## Common mistakes

- Writing pseudocode so vague that it skips the hard logic
- Writing real code and calling it pseudocode

## Check your understanding

1. Why write pseudocode before code?
2. What makes pseudocode easy to translate?

## Learn more from official sources

- [Pseudocode (Wikipedia)](https://en.wikipedia.org/wiki/Pseudocode)

## Explore further

**Pseudocode keywords and how languages write them**

| Pseudocode | C# | Python |
| --- | --- | --- |
| IF … THEN … ELSE | `if (…) { } else { }` | `if …:` / `else:` |
| WHILE … DO | `while (…) { }` | `while …:` |
| FOR EACH item IN list | `foreach (var item in list)` | `for item in list:` |
| OUTPUT x | `Console.WriteLine(x);` | `print(x)` |

**Words to search for:** pseudocode conventions, structured English, algorithm design, dry run, trace table, step-wise refinement.

**Further reading:**

- [Pseudocode (BBC Bitesize)](https://www.bbc.co.uk/bitesize/guides/z3bq7ty/revision/1)
- [Trace tables (Isaac Computer Science)](https://isaaccomputerscience.org/concepts/prog_trace_tables)
- [Stepwise refinement (Wikipedia)](https://en.wikipedia.org/wiki/Top-down_and_bottom-up_design)

Next: the module lab, [Plan before you code](../exercises/exercise-problem-solving.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/pseudocode>
