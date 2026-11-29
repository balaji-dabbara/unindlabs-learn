---
contentType: lesson
lessonId: lesson-connecting-an-agent-to-mcp-servers
pathId: path-2
moduleId: module-intro-to-mcp
title: Connecting an agent to MCP servers
objectives:
  - Configuring MCP servers in a client
  - Local versus remote servers
  - Authenticating and scoping access
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Connecting an agent to MCP servers

Module: [Intro to MCP](../modules/module-intro-to-mcp.md)

_Where this fits: After what mcp is, this lesson moves to connecting an agent to mcp servers so you can apply the previous concept with more depth and better engineering judgment._

Connecting an agent to MCP servers gives it real abilities, such as reading issues or querying a database. Configuration and trust are the key decisions.

## Key concepts

- Configuring MCP servers in a client
- Local versus remote servers
- Authenticating and scoping access

## Diagram

**Connecting An Agent To MCP Servers.** Visual map for Connecting An Agent To MCP Servers: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nConnecting An Agent To MCP Servers]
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

### Real-world example: Connecting an agent to MCP servers

In intro to mcp, teams use connecting an agent to mcp servers to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Connect a coding agent to an MCP server such as GitHub’s, use it to complete a real task and save the transcript.

## Common mistakes

- Installing servers from unknown sources
- Granting write access when read access is enough

## Check your understanding

1. What is the difference between a local and a remote MCP server?
2. How do you limit what a server can do?

## Learn more from official sources

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Microsoft Entra ID documentation](https://learn.microsoft.com/en-us/entra/identity/)

## Explore further

**Words to search for:** connecting an agent to mcp servers, intro to mcp, connecting an agent to mcp servers best practices, connecting an agent to mcp servers design patterns, connecting an agent to mcp servers trade-offs, connecting an agent to mcp servers implementation checklist.

**Further reading:**

- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

Next: the module lab, [Connect an MCP server](../exercises/exercise-intro-to-mcp.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/connecting-an-agent-to-mcp-servers>
