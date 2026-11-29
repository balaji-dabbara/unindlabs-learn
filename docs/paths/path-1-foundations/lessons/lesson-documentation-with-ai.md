---
contentType: lesson
lessonId: lesson-documentation-with-ai
pathId: path-1
moduleId: module-ai-assisted-development
title: Documentation with AI
objectives:
  - Drafting READMEs and code comments with AI
  - Checking every statement against the real code
  - 'Writing for the reader, not to fill space'
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Documentation with AI

Module: [AI-assisted development](../modules/module-ai-assisted-development.md)

_Where this fits: AI can draft tests; it can also draft documentation. As with tests, your job is to make sure what it writes is true._

AI can draft documentation from your code in seconds. Your job is to make sure it is accurate, clear and useful to the reader.

## Key concepts

- Drafting READMEs and code comments with AI
- Checking every statement against the real code
- Writing for the reader, not to fill space

## Diagram

**Documenting with AI.** Let AI draft the documentation, then check every statement against the real code before you publish it.

```mermaid
flowchart LR
  code["Your code"]
  ai{{"AI drafts docs"}}
  check["Check each statement<br/>against the code"]
  trim["Remove what readers<br/>do not need"]
  docs[("Published docs")]
  code --> ai --> check --> trim --> docs
  class code client
  class ai agent
  class check,trim service
  class docs data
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

### An XML documentation comment

AI can draft these; you check every word against the code.

```csharp
/// <summary>
/// Returns true when the task is not done and its due date is before today.
/// </summary>
public bool IsOverdue(DateOnly today) => !Done && DueOn < today;
```

**Try it yourself:**

1. Add the method to a `TaskItem` class in your Task Tracker project.
2. Hover over a call to `IsOverdue` in VS Code: the summary appears as a tooltip.

## Try it

Ask an assistant to document one module, then correct every inaccuracy and remove anything a reader would not need.

## Common mistakes

- Documentation that describes code that does not exist
- Long, vague text nobody reads

## Check your understanding

1. What must you check in AI-written documentation?
2. Who is documentation for?

## Learn more from official sources

- [About READMEs (GitHub Docs)](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)

## Explore further

**Code comments for documentation in each language**

| Language | Style | Example |
| --- | --- | --- |
| C# | XML doc comments | `/// <summary>Works out the fee.</summary>` |
| Java | Javadoc | `/** Works out the fee. */` |
| Python | Docstring | `"""Work out the fee."""` |
| JavaScript | JSDoc | `/** Works out the fee. */` |

**Words to search for:** XML documentation comments, docstring, JSDoc, API reference, changelog, Diátaxis framework, docs review.

**Further reading:**

- [Diátaxis: a framework for technical documentation](https://diataxis.fr/)
- [XML documentation comments in C# (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/xmldoc/)
- [PEP 257: docstring conventions](https://peps.python.org/pep-0257/)
- [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)

Next: the module lab, [Improve code with an AI assistant](../exercises/exercise-ai-assisted-development.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/documentation-with-ai>
