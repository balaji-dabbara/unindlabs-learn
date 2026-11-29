---
contentType: lesson
lessonId: lesson-refactoring-with-ai
pathId: path-1
moduleId: module-ai-assisted-development
title: Refactoring with AI
objectives:
  - Refactor only with tests in place
  - 'Small, reviewable steps'
  - 'Common refactorings: extract method, rename, remove duplication'
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Refactoring with AI

Module: [AI-assisted development](../modules/module-ai-assisted-development.md)

_Where this fits: With tests and documentation in place, you can safely improve code’s structure. AI can suggest refactorings, and your tests prove nothing broke._

Refactoring improves code’s structure without changing what it does. AI can suggest refactorings, and tests prove nothing broke.

## Key concepts

- Refactor only with tests in place
- Small, reviewable steps
- Common refactorings: extract method, rename, remove duplication

## Diagram

**Refactoring safely with AI.** Tests come first. Apply AI suggestions in small steps and run the tests after each one.

```mermaid
flowchart LR
  tests["Tests pass"]
  ai{{"AI suggests a<br/>refactoring"}}
  apply["Apply one small step"]
  run{"Tests still pass?"}
  commit[("Commit")]
  undo["Undo the step"]
  tests --> ai --> apply --> run
  run -->|"yes"| commit --> ai
  run -->|"no"| undo --> ai
  class tests,commit data
  class ai agent
  class apply service
  class undo external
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

### Extract a method

A small, safe refactoring: same behaviour, clearer code.

```csharp
// Before
if (!task.Done && task.DueOn < today) Console.WriteLine("Overdue");

// After
if (task.IsOverdue(today)) Console.WriteLine("Overdue");
```

**Try it yourself:**

1. Find a condition in your own project that you repeat or that is hard to read.
2. Move it into a well-named method, as shown, then run your tests (`dotnet test`) to prove the behaviour did not change.

## Try it

Ask an assistant to refactor one long method, apply it in small commits and run the tests after each one.

## Common mistakes

- Refactoring without tests
- Accepting a large rewrite you do not understand

## Check your understanding

1. What does refactoring mean?
2. Why refactor in small steps?

## Learn more from official sources

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)

## Explore further

**Common refactorings**

| Smell | Refactoring |
| --- | --- |
| A long function | Extract smaller functions |
| Copied code | Move it into one shared function |
| Unclear names | Rename variables and functions |
| Magic numbers such as `199` | Replace with a named constant |
| Deeply nested `if`s | Return early (guard clauses) |

**Words to search for:** refactoring, code smell, extract method, rename, duplicate code, behaviour-preserving change, technical debt.

**Further reading:**

- [Refactoring catalogue (Martin Fowler)](https://refactoring.com/catalog/)
- [Refactoring source code in VS Code](https://code.visualstudio.com/docs/editing/refactoring)
- [Code smells and refactorings (Refactoring Guru)](https://refactoring.guru/refactoring/smells)

Next: the module lab, [Improve code with an AI assistant](../exercises/exercise-ai-assisted-development.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/refactoring-with-ai>
