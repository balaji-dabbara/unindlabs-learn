---
contentType: lesson
lessonId: lesson-building-mcp-servers
pathId: path-3
moduleId: module-mcp-and-ai-integrations
title: Building MCP servers
objectives:
  - Using an official MCP SDK
  - Defining tools with input schemas and clear descriptions
  - Validating input and returning useful errors
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Building MCP servers

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

_Where this fits: After model context protocol (mcp), this lesson moves to building mcp servers so you can apply the previous concept with more depth and better engineering judgment._

Building an MCP server turns your API into tools any compatible agent can use. Clear tools and strict validation are what make it safe and useful.

## Key concepts

- Using an official MCP SDK
- Defining tools with input schemas and clear descriptions
- Validating input and returning useful errors

## Diagram

**Building MCP Servers.** Visual map for Building MCP Servers: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nBuilding MCP Servers]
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

### Real-world example: Building MCP servers

In mcp & ai integrations, teams use building mcp servers to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build an MCP server with three tools over your API, validate every input and write a contract test for each tool.

## Common mistakes

- Tools that pass input straight to the database
- Error messages that leak internals

## Check your understanding

1. Why validate tool input on the server?
2. What should a tool description say?

## Learn more from official sources

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** building mcp servers, mcp & ai integrations, building mcp servers best practices, building mcp servers design patterns, building mcp servers trade-offs, building mcp servers implementation checklist.

**Further reading:**

- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

Next: the module lab, [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/building-mcp-servers>
