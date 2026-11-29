---
contentType: lesson
lessonId: lesson-ai-coding-assistants-in-the-editor
pathId: path-2
moduleId: module-ai-assisted-development
title: AI coding assistants in the editor
objectives:
  - 'Inline completions, chat and edits in the editor'
  - 'Giving context: open files, comments and clear names'
  - Accepting suggestions only after reading them
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: AI coding assistants in the editor

Module: [AI-assisted development](../modules/module-ai-assisted-development.md)

_Where this fits: This module begins with ai coding assistants in the editor, setting the foundation for everything that follows in ai-assisted development. Focus on understanding the reasoning first, then map each idea to your project work._

AI assistants in the editor complete code, explain it and answer questions in context. They can make you much faster, as long as you stay in charge.

## Key concepts

- Inline completions, chat and edits in the editor
- Giving context: open files, comments and clear names
- Accepting suggestions only after reading them

## Diagram

**AI Coding Assistants In The Editor.** Visual map for AI Coding Assistants In The Editor: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nAI Coding Assistants In The Editor]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: AI coding assistants in the editor

In ai-assisted development, teams use ai coding assistants in the editor to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Implement a small function twice, once without and once with an AI assistant. Record the time taken and every change you had to make to the AI version.

## Common mistakes

- Accepting long completions without reading them
- Letting the assistant choose the design

## Check your understanding

1. How do you give an assistant better context?
2. What should you check before accepting a suggestion?

## Learn more from official sources

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** ai coding assistants in the editor, ai-assisted development, ai coding assistants in the editor best practices, ai coding assistants in the editor design patterns, ai coding assistants in the editor trade-offs, ai coding assistants in the editor implementation checklist.

**Further reading:**

- [Architecture Decision Records](https://adr.github.io/)
- [GitHub Docs](https://docs.github.com/)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)

Next: the module lab, [Pair with an assistant](../exercises/exercise-ai-assisted-development.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/ai-coding-assistants-in-the-editor>
