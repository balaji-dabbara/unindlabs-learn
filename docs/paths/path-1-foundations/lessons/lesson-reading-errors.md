---
contentType: lesson
lessonId: lesson-reading-errors
pathId: path-1
moduleId: module-debugging-fundamentals
title: Reading errors
objectives:
  - Compiler errors stop the code building; runtime errors happen while it runs
  - Stack traces show the file and line where an exception was thrown
  - Read from the top and look for your own code first
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Reading errors

Module: [Debugging fundamentals](../modules/module-debugging-fundamentals.md)

_Where this fits: You can now write real programs, which means you will also meet real errors. Fixing them starts with reading what the error message tells you._

Error messages tell you what went wrong and where. Reading them carefully is the fastest way to fix most bugs.

## Key concepts

- Compiler errors stop the code building; runtime errors happen while it runs
- Stack traces show the file and line where an exception was thrown
- Read from the top and look for your own code first

## Diagram

**Two kinds of error.** Compiler errors stop the code from building. Runtime errors happen while the program runs and come with a stack trace.

```mermaid
flowchart LR
  code["Your code"]
  compile{"Builds?"}
  compileErr["Compiler error<br/>file, line, message"]
  run{"Runs without<br/>an exception?"}
  runtimeErr["Runtime error<br/>stack trace"]
  ok(["Program works"])
  code --> compile
  compile -->|"no"| compileErr
  compile -->|"yes"| run
  run -->|"no"| runtimeErr
  run -->|"yes"| ok
  class code client
  class compileErr,runtimeErr external
  class ok user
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

### Reading a runtime error

The first line says what went wrong; the stack trace says where. Look for your own file and line first.

```
Unhandled exception. System.DivideByZeroException:
  Attempted to divide by zero.
   at Program.<Main>$(String[] args) in C:\apps\Splitter\Program.cs:line 6
```

## Try it

Cause three errors on purpose: a typo, a wrong type and dividing by zero. For each, write what the message says and how to fix it.

## Common mistakes

- Ignoring the message and guessing
- Fixing the last line of a stack trace instead of the first in your code

## Check your understanding

1. What is the difference between a compiler error and a runtime error?
2. What does a stack trace tell you?

## Learn more from official sources

- [Exceptions (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/exceptions/)

## Explore further

**What the same mistake looks like in each language**

| Mistake | C# | Python | JavaScript |
| --- | --- | --- | --- |
| Divide a whole number by zero | `DivideByZeroException` | `ZeroDivisionError` | No error: the result is `Infinity` |
| Use something that is null | `NullReferenceException` | `AttributeError` on `None` | `TypeError: Cannot read properties of null` |
| Read past the end of a list | `ArgumentOutOfRangeException` | `IndexError` | No error: `undefined` |
| Misspell a name | Compiler error `CS0103` | `NameError` when the line runs | `ReferenceError` when the line runs |

**Words to search for:** compile-time error, runtime error, exception, stack trace, traceback, error code, logic error.

**Further reading:**

- [Errors and exceptions (Python tutorial)](https://docs.python.org/3/tutorial/errors.html)
- [JavaScript error reference (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors)
- [C# compiler errors (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/compiler-messages/)

Next: the module lab, [Fix a broken program](../exercises/exercise-debugging-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/reading-errors>
