---
contentType: lesson
lessonId: lesson-verifying-ai-output
pathId: path-1
moduleId: module-learning-with-ai
title: Verifying AI output
objectives:
  - Run the code and test edge cases rather than just reading it
  - Check claims about libraries against official documentation
  - 'Watch for invented methods, outdated syntax and missing error handling'
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Verifying AI output

Module: [Learning with AI](../modules/module-learning-with-ai.md)

_Where this fits: Better prompts give better answers, but even good answers can be wrong. This lesson teaches you to check them before you rely on them._

AI assistants can be confidently wrong. Checking their answers against running code and official documentation is a core professional habit.

## Key concepts

- Run the code and test edge cases rather than just reading it
- Check claims about libraries against official documentation
- Watch for invented methods, outdated syntax and missing error handling

## Diagram

**Checking an AI answer.** Run the code, test edge cases and compare with official documentation before you trust an AI answer.

```mermaid
flowchart TB
  answer{{"AI answer"}}
  run["Run the code"]
  edge["Try edge cases"]
  docs["Check official docs"]
  ok{"All good?"}
  use["Use it, and note<br/>what you checked"]
  fix["Correct it or<br/>ask again"]
  answer --> run --> edge --> docs --> ok
  ok -->|"yes"| use
  ok -->|"no"| fix
  class answer agent
  class run,edge,docs service
  class use data
  class fix external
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

### An answer that compiles but is wrong

An assistant might suggest this to average marks. It compiles, but integer division throws away the decimals: 7 / 2 gives 3, not 3.5. Testing with real numbers catches it.

```csharp
int total = 7;
int count = 2;
double average = total / count;   // 3, not 3.5!
double fixedAverage = (double)total / count; // 3.5
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Ask an AI assistant three C# questions. Run each answer, check it on Microsoft Learn and mark it right, partly right or wrong.

## Common mistakes

- Assuming code is correct because it compiles
- Using an API the AI invented without checking it exists

## Check your understanding

1. Name two ways to check an AI answer.
2. What are signs that an answer may be out of date?

## Learn more from official sources

- [C# documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/)

## Explore further

**How to check what an AI gives you**

| AI gave you | Check it by |
| --- | --- |
| Code | Building it, running it and testing edge cases |
| An API or method name | Finding it in the official documentation |
| A command | Reading what each flag does before running it |
| A fact or number | Finding a primary source |

**Words to search for:** hallucination, code review, test before you trust, official documentation, deprecated API, source verification, licence of generated code.

**Further reading:**

- [Review AI-generated code (GitHub Docs)](https://docs.github.com/en/copilot/tutorials/review-ai-generated-code)
- [.NET API browser (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/api/)
- [Python standard library reference](https://docs.python.org/3/library/index.html)

Next: the module lab, [Learn a concept with AI, then prove it](../exercises/exercise-learning-with-ai.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/verifying-ai-output>
