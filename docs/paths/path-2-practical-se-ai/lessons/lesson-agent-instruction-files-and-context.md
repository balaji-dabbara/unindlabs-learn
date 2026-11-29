---
contentType: lesson
lessonId: lesson-agent-instruction-files-and-context
pathId: path-2
moduleId: module-coding-agents
title: Agent instruction files & context
objectives:
  - 'What to put in AGENTS.md: commands, conventions and rules'
  - 'Keeping instructions short, specific and current'
  - Context limits and why focused context beats more context
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Agent instruction files & context

Module: [Coding agents](../modules/module-coding-agents.md)

_Where this fits: After delegating a ticket to an agent, this lesson moves to agent instruction files & context so you can apply the previous concept with more depth and better engineering judgment._

Instruction files such as AGENTS.md tell coding agents how to build, test and style your project. Good instructions make every agent run better.

## Key concepts

- What to put in AGENTS.md: commands, conventions and rules
- Keeping instructions short, specific and current
- Context limits and why focused context beats more context

## Diagram

**Agent Instruction Files And Context.** What to put in AGENTS.md: commands, conventions and rules; Keeping instructions short, specific and current

```mermaid
flowchart TD
global[Repository-wide rules] --> agent[Agent task]
folder[Folder-specific instructions] --> agent
files[Relevant source and tests] --> context[Focused context]
issue[Acceptance criteria] --> context
context --> agent
stale[Outdated or contradictory instructions] --> noise[Noise and incorrect assumptions]
noise --> agent
agent --> outcome[Small scoped patch plus evidence]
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

### Keeping repository instructions executable

A repository instruction file names the real commands for restoring, testing and building the API and client, plus the rule to avoid committing secrets. A monthly check runs those commands and removes stale guidance, so an agent does not follow a copied instruction for tooling the project no longer uses.

## Try it

Write an AGENTS.md for your repository with setup, build, test and style rules. Run an agent before and after and compare the results.

## Common mistakes

- Instructions that contradict the actual project
- Huge instruction files nobody maintains

## Check your understanding

1. What belongs in AGENTS.md?
2. Why can more context make results worse?

## Learn more from official sources

- [AGENTS.md](https://agents.md/)
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** agent instruction files & context, coding agents, agent instruction files & context best practices, agent instruction files & context design patterns, agent instruction files & context trade-offs, agent instruction files & context implementation checklist.

**Further reading:**

- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [GitHub Docs](https://docs.github.com/)
- [Model Context Protocol](https://modelcontextprotocol.io/)

Next: the module lab, [Agent sprint](../exercises/exercise-coding-agents.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/agent-instruction-files-and-context>
