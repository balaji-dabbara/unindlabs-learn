---
contentType: lesson
lessonId: lesson-visual-studio-and-vs-code-debugging
pathId: path-2
moduleId: module-developer-tooling
title: Visual Studio & VS Code debugging
objectives:
  - Conditional breakpoints and logpoints
  - 'The call stack, locals and watch windows'
  - Debugging tests and attaching to a running process
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Visual Studio & VS Code debugging

Module: [Developer tooling](../modules/module-developer-tooling.md)

_Where this fits: After terminal & powershell, this lesson moves to visual studio & vs code debugging so you can apply the previous concept with more depth and better engineering judgment._

Professional debugging goes beyond breakpoints: conditional breakpoints, watches and the call stack let you find hard bugs quickly.

## Key concepts

- Conditional breakpoints and logpoints
- The call stack, locals and watch windows
- Debugging tests and attaching to a running process

## Diagram

**Visual Studio And Vs Code Debugging.** Conditional breakpoints and logpoints; The call stack, locals and watch windows

```mermaid
sequenceDiagram
actor Engineer
participant Test as Failing test
participant Debugger
participant Stack as Call stack
participant Locals as Locals and watch
Engineer->>Test: Run focused test
Test-->>Debugger: Pause at conditional breakpoint
Debugger->>Stack: Inspect callers
Debugger->>Locals: Inspect failing input and state
Locals-->>Engineer: Identify incorrect assumption
Engineer->>Test: Fix cause and rerun
Test-->>Engineer: Regression test passes
```

## In the real world

_Real products are simplified here to show the idea._

### Tracing an incorrect seat count

A test shows the event list has one more available seat than the database. A conditional breakpoint on the capacity update, plus the call stack and watched event ID, reveals that a retry path applies the decrement twice; the fix is verified with a regression test.

## Try it

Debug a failing unit test with a conditional breakpoint that stops only on the failing input. Write the root cause in two sentences.

## Common mistakes

- Adding print statements everywhere instead of using the debugger
- Stopping at the first suspicious line without confirming the cause

## Check your understanding

1. When is a conditional breakpoint useful?
2. What does the call stack tell you?

## Learn more from official sources

- [Visual Studio debugger (Microsoft Learn)](https://learn.microsoft.com/en-us/visualstudio/debugger/)
- [VS Code documentation](https://code.visualstudio.com/docs)

## Explore further

**Words to search for:** visual studio & vs code debugging, developer tooling, visual studio & vs code debugging best practices, visual studio & vs code debugging design patterns, visual studio & vs code debugging trade-offs, visual studio & vs code debugging implementation checklist.

**Further reading:**

- [React documentation](https://react.dev/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)

Next: the module lab, [Script your setup](../exercises/exercise-developer-tooling.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/visual-studio-and-vs-code-debugging>
