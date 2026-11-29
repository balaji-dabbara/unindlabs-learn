---
contentType: lesson
lessonId: lesson-coding-agents-github-copilot-claude-code-openai-codex-and-cursor
pathId: path-2
moduleId: module-coding-agents
title: 'Coding agents: GitHub Copilot, Claude Code, OpenAI Codex & Cursor'
objectives:
  - Editor assistants versus autonomous agents
  - 'How agents use the terminal, tests and repository context'
  - Where agents shine (well-defined tasks) and where they struggle (vague or novel work)
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Coding agents: GitHub Copilot, Claude Code, OpenAI Codex & Cursor

Module: [Coding agents](../modules/module-coding-agents.md)

_Where this fits: This module begins with coding agents: github copilot, claude code, openai codex & cursor, setting the foundation for everything that follows in coding agents. Focus on understanding the reasoning first, then map each idea to your project work._

Coding agents go beyond completions: they read a codebase, plan, edit many files and run commands. Knowing what each tool does well helps you choose the right one.

## Key concepts

- Editor assistants versus autonomous agents
- How agents use the terminal, tests and repository context
- Where agents shine (well-defined tasks) and where they struggle (vague or novel work)

## Diagram

**Coding Agents Github Copilot Claude Code Openai Codex And Cursor.** Editor assistants versus autonomous agents; How agents use the terminal, tests and repository context

```mermaid
flowchart TD
task[Well-defined task] --> context[Repository instructions and relevant files]
context --> agent[Agent plans and proposes edits]
agent --> tools[Terminal, editor and tests]
tools --> diff[Patch and evidence]
diff --> human[Engineer reviews scope and correctness]
human -->|accept| merge[Integrate change]
human -->|revise| agent
novel[Ambiguous or high-impact task] --> humanLead[Human decomposes and directs work]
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

### Comparing agents on the same bounded issue

Two coding agents receive the same issue to add server-side pagination, the same repository instructions and the same acceptance tests. The engineer compares changed files, test evidence, scope adherence and review effort across repeated runs rather than declaring a winner from one output.

## Try it

Give the same small, well-defined issue to two agents. Compare their plans, the quality of the change and how many review comments each needed.

## Common mistakes

- Letting an agent run commands you have not reviewed
- Judging tools on one lucky or unlucky run

## Check your understanding

1. How is an agent different from an editor completion?
2. What kinds of task suit an agent?

## Learn more from official sources

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)
- [Claude Code overview](https://docs.claude.com/en/docs/claude-code/overview)
- [OpenAI Codex (GitHub)](https://github.com/openai/codex)
- [Cursor documentation](https://docs.cursor.com/)

## Explore further

**Words to search for:** coding agents: github copilot, claude code, openai codex & cursor, coding agents, coding agents: github copilot, claude code, openai codex & cursor best practices, coding agents: github copilot, claude code, openai codex & cursor design patterns, coding agents: github copilot, claude code, openai codex & cursor trade-offs, coding agents: github copilot, claude code, openai codex & cursor implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Model Context Protocol](https://modelcontextprotocol.io/)

Next: the module lab, [Agent sprint](../exercises/exercise-coding-agents.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/coding-agents-github-copilot-claude-code-openai-codex-and-cursor>
