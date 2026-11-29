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

**Delegating A Ticket To An Agent.** Writing well-scoped issues with acceptance criteria; Pointing the agent at tests and conventions

```mermaid
sequenceDiagram
actor Engineer
participant Issue as Ticket
participant Agent
participant Tests
participant Reviewer
Engineer->>Issue: Define context, scope and acceptance criteria
Engineer->>Agent: Assign ticket and point to conventions
Agent->>Engineer: Propose plan
Engineer-->>Agent: Confirm or narrow plan
Agent->>Tests: Implement and run focused tests
Tests-->>Agent: Evidence and failures
Agent-->>Reviewer: Open pull request with summary
Reviewer->>Reviewer: Check diff, tests and scope
```

## In the real world

_Real products are simplified here to show the idea._

### Delegating a bounded pagination change

An issue asks an agent to add a page-size parameter to `GET /events`, cap it at 100, preserve existing defaults and add tests for invalid values. The engineer reviews the plan before edits and stops delegation if the agent proposes changing unrelated authentication code.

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
