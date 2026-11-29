---
contentType: lesson
lessonId: lesson-delegating-a-ticket-to-an-agent
pathId: path-2
moduleId: module-coding-agents
title: Delegating a ticket to an agent
objectives:
  - Writing well-scoped issues with acceptance criteria
  - Pointing the agent at tests and conventions
  - Checking the plan before letting it change code
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Delegating a ticket to an agent

Module: [Coding agents](../modules/module-coding-agents.md)

_Where this fits: After coding agents: github copilot, claude code, openai codex & cursor, this lesson moves to delegating a ticket to an agent so you can apply the previous concept with more depth and better engineering judgment._

Delegating to an agent works like delegating to a new teammate: clear scope, acceptance criteria and a way to check the result.

## Key concepts

- Writing well-scoped issues with acceptance criteria
- Pointing the agent at tests and conventions
- Checking the plan before letting it change code

## Diagram

**Delegating A Ticket To An Agent.** Visual map for Delegating A Ticket To An Agent: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nDelegating A Ticket To An Agent]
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

### Real-world example: Delegating a ticket to an agent

In coding agents, teams use delegating a ticket to an agent to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Rewrite a vague issue into a well-scoped one with acceptance criteria, delegate it to an agent and record how much rework the result needed.

## Common mistakes

- Delegating vague or risky work
- Skipping the plan review

## Check your understanding

1. What makes an issue ready to delegate?
2. Why review the agent’s plan first?

## Learn more from official sources

- [GitHub Issues (GitHub Docs)](https://docs.github.com/en/issues)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

## Explore further

**Words to search for:** delegating a ticket to an agent, coding agents, delegating a ticket to an agent best practices, delegating a ticket to an agent design patterns, delegating a ticket to an agent trade-offs, delegating a ticket to an agent implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)

Next: the module lab, [Agent sprint](../exercises/exercise-coding-agents.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/delegating-a-ticket-to-an-agent>
