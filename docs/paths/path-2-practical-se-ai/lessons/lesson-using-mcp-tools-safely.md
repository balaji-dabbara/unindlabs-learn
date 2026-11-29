---
contentType: lesson
lessonId: lesson-using-mcp-tools-safely
pathId: path-2
moduleId: module-intro-to-mcp
title: Using MCP tools safely
objectives:
  - Least-privilege permissions for each tool
  - Approving actions that change data
  - Untrusted content in tool results can carry instructions
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Using MCP tools safely

Module: [Intro to MCP](../modules/module-intro-to-mcp.md)

_Where this fits: After connecting an agent to mcp servers, this lesson moves to using mcp tools safely so you can apply the previous concept with more depth and better engineering judgment._

Tools give agents power, and power needs limits. Safe MCP use means least privilege, human approval for risky actions and awareness of injected instructions.

## Key concepts

- Least-privilege permissions for each tool
- Approving actions that change data
- Untrusted content in tool results can carry instructions

## Diagram

**Using MCP Tools Safely.** Least-privilege permissions for each tool; Approving actions that change data

```mermaid
flowchart TD
tool[Agent proposes tool call] --> policy[Check tool allow-list]
policy --> permission{Read-only or write action?}
permission -->|read| scope[Apply user-scoped access]
permission -->|write| approval[Require explicit approval]
scope --> input[Validate arguments and destination]
approval --> input
input --> execute[Execute least-privilege operation]
execute --> result[Treat tool output as untrusted data]
result --> agent[Agent continues with bounded context]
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

### Separating read actions from destructive actions

An event assistant can search events without approval, but cancelling a booking requires a separate authorised action and explicit confirmation. Text returned from an event description is treated as untrusted data and cannot change the tool's allow-list or grant extra access.

## Try it

List every tool your agent can use, mark each as read or write, remove any it does not need and write down two ways it could be misused.

## Common mistakes

- Auto-approving every tool call
- Trusting text returned by a tool as if it came from the user

## Check your understanding

1. Why require approval for write actions?
2. How can a tool result attack an agent?

## Learn more from official sources

- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** using mcp tools safely, intro to mcp, using mcp tools safely best practices, using mcp tools safely design patterns, using mcp tools safely trade-offs, using mcp tools safely implementation checklist.

**Further reading:**

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [Connect an MCP server](../exercises/exercise-intro-to-mcp.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/using-mcp-tools-safely>
