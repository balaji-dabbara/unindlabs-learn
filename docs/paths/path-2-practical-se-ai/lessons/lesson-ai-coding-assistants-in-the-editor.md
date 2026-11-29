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

**AI Coding Assistants In The Editor.** Inline completions, chat and edits in the editor; Giving context: open files, comments and clear names

```mermaid
sequenceDiagram
actor Developer
participant Editor
participant Context as Open files and selection
participant Assistant
participant Diff
Developer->>Editor: Ask for a bounded change
Editor->>Context: Gather relevant code context
Context->>Assistant: Prompt plus selected context
Assistant-->>Diff: Proposed completion or edit
Developer->>Diff: Read every changed line
Developer->>Editor: Accept, edit, or reject
Editor->>Developer: Run tests and inspect result
```

## In the real world

_Real products are simplified here to show the idea._

### Using editor assistance without yielding design control

While adding a date filter, a developer asks an editor assistant to explain an unfamiliar component and propose a small typed change. They inspect the diff, reject a suggestion that duplicates API state, and run the existing component tests before accepting the useful portion.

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
