---
contentType: lesson
lessonId: lesson-debugger-basics
pathId: path-1
moduleId: module-debugging-fundamentals
title: Debugger basics
objectives:
  - Breakpoints pause the program on a line
  - 'Step over, step into and continue'
  - Watching variable values change
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Debugger basics

Module: [Debugging fundamentals](../modules/module-debugging-fundamentals.md)

_Where this fits: Error messages tell you where something failed. The debugger lets you pause the program there and see why._

A debugger pauses your program so you can look inside it while it runs. It is much faster than guessing or adding print statements everywhere.

## Key concepts

- Breakpoints pause the program on a line
- Step over, step into and continue
- Watching variable values change

## Diagram

**Debugging with breakpoints.** Pause at a breakpoint, step through the code and watch the variables until you see where they go wrong.

```mermaid
flowchart LR
  bp["Set a breakpoint"]
  run["Run with the debugger"]
  pause["Paused on the line"]
  watch["Watch variables"]
  step["Step over or into"]
  found(["Cause found"])
  bp --> run --> pause --> watch --> step
  step -->|"next line"| watch
  step --> found
  class bp,run client
  class pause,watch,step service
  class found user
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

### Where to put a breakpoint

Pause inside the loop to watch `total` change each time round.

```csharp
decimal total = 0;
foreach (decimal price in prices)
{
    total += price; // set a breakpoint here and watch total
}
```

**Try it yourself:**

1. Create a console app (`dotnet new console -o TryDebug`) and add `decimal[] prices = { 120m, 80m, 45m };` above the code.
2. Click in the margin next to `total += price;` to set a breakpoint.
3. Press F5 in VS Code, then step with F10 and watch `total` in the Variables panel.

## Try it

Set a breakpoint inside a loop, step through three iterations and write down how each variable changes.

## Common mistakes

- Changing code at random until the error disappears
- Fixing the symptom instead of the cause

## Check your understanding

1. What is the difference between step over and step into?
2. Why reproduce a bug before fixing it?

## Learn more from official sources

- [Debug a .NET console app with VS Code (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/tutorials/debugging-with-visual-studio-code)

## Explore further

**Debugger controls in VS Code**

| Action | Key (Windows) | What it does |
| --- | --- | --- |
| Start debugging | F5 | Run with breakpoints active |
| Step over | F10 | Run the current line, then pause |
| Step into | F11 | Go inside the function on this line |
| Step out | Shift+F11 | Finish this function and pause in the caller |
| Continue | F5 | Run to the next breakpoint |

**Words to search for:** breakpoint, step over, step into, step out, watch expression, call stack, conditional breakpoint, rubber duck debugging, logpoint.

**Further reading:**

- [Debugging in VS Code](https://code.visualstudio.com/docs/debugtest/debugging)
- [Python debugging in VS Code](https://code.visualstudio.com/docs/python/debugging)
- [Rubber duck debugging (Wikipedia)](https://en.wikipedia.org/wiki/Rubber_duck_debugging)

Next: the module lab, [Fix a broken program](../exercises/exercise-debugging-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/debugger-basics>
