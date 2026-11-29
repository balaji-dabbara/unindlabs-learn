---
contentType: lesson
lessonId: lesson-using-ai-effectively
pathId: path-1
moduleId: module-learning-with-ai
title: Using AI effectively
objectives:
  - 'Ask for explanations and reasons, not just answers'
  - Use AI to check your understanding after you try first
  - 'Keep ownership: you must understand what you submit'
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Using AI effectively

Module: [Learning with AI](../modules/module-learning-with-ai.md)

_Where this fits: Your workstation is ready. The last tool to learn is the AI assistant you installed, and the first skill is using it to learn rather than to avoid learning._

AI assistants can explain code, suggest fixes and answer questions, which speeds up learning. Used well they are a patient tutor; used badly they stop you learning.

## Key concepts

- Ask for explanations and reasons, not just answers
- Use AI to check your understanding after you try first
- Keep ownership: you must understand what you submit

## Diagram

**Learning with AI, the right way round.** Try first, then use AI to explain and review, then prove your understanding without it.

```mermaid
flowchart LR
  try["Try it yourself"]
  ask{{"Ask AI to explain<br/>or review"}}
  check["Check against<br/>official docs"]
  own["Explain it in<br/>your own words"]
  try --> ask --> check --> own
  own -.->|"still unsure"| try
  class try,own client
  class ask agent
  class check service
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

### GitHub Copilot, ChatGPT and Claude

Developers use these assistants to explain unfamiliar code, suggest tests and draft documentation. The best results come from people who already tried the problem and ask specific questions.

## Try it

Solve a small problem yourself first, then ask an AI assistant to review your solution and explain one improvement.

## Common mistakes

- Copying answers without understanding them
- Asking AI before trying anything yourself

## Check your understanding

1. Why try first before asking AI?
2. What makes AI help you learn rather than replace learning?

## Learn more from official sources

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)

## Explore further

**AI coding assistants**

| Assistant | Where it runs | Good first use |
| --- | --- | --- |
| GitHub Copilot | Inside VS Code and on github.com | Explain code and suggest the next lines |
| Claude Code | Terminal, VS Code and desktop | Explore a project and make multi-file changes |
| OpenAI Codex | Terminal, IDE and cloud | Delegate a small, well-described task |
| Cursor | Its own VS Code-based editor | Chat about the open project |

**Words to search for:** AI pair programmer, code completion, chat vs agent mode, context, hallucination, AI-assisted learning, explain this code.

**Further reading:**

- [Best practices for using GitHub Copilot (GitHub Docs)](https://docs.github.com/en/copilot/get-started/best-practices)
- [Claude Code overview (Anthropic)](https://code.claude.com/docs/en/overview)
- [Cursor documentation](https://cursor.com/docs)

Next: the module lab, [Learn a concept with AI, then prove it](../exercises/exercise-learning-with-ai.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/using-ai-effectively>
