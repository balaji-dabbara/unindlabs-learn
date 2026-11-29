---
contentType: lesson
lessonId: lesson-what-mcp-is
pathId: path-2
moduleId: module-intro-to-mcp
title: What MCP is
objectives:
  - 'Hosts, clients and servers'
  - 'Tools, resources and prompts'
  - Why a standard protocol beats one-off integrations
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: What MCP is

Module: [Intro to MCP](../modules/module-intro-to-mcp.md)

_Where this fits: This module begins with what mcp is, setting the foundation for everything that follows in intro to mcp. Focus on understanding the reasoning first, then map each idea to your project work._

The Model Context Protocol (MCP) is an open standard for connecting AI applications to tools and data. One MCP server can serve many different agents.

## Key concepts

- Hosts, clients and servers
- Tools, resources and prompts
- Why a standard protocol beats one-off integrations

## Diagram

**How MCP connects agents to tools.** An AI host such as a coding agent runs MCP clients. Each client connects to one MCP server, which exposes tools, resources and prompts over a system you control.

```mermaid
flowchart LR
  user(["Developer"])
  host{{"AI host<br/>coding agent"}}
  c1["MCP client"]
  c2["MCP client"]
  s1["GitHub MCP server"]
  s2["Database MCP server"]
  gh[("GitHub API")]
  db[("Database")]
  user -->|"task"| host
  host --> c1
  host --> c2
  c1 -->|"tools"| s1
  c2 -->|"tools"| s2
  s1 --> gh
  s2 --> db
  class user user
  class host agent
  class c1,c2 service
  class s1,s2 external
  class gh,db data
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

### Distinguishing an MCP host from its servers

An editor acts as the MCP host and creates a client connection to a GitHub server and a separate read-only database server. Each server advertises its own tools or resources through the protocol; MCP standardises discovery and calls but does not make an installed server trustworthy by itself.

## Try it

Read the MCP introduction and draw how a coding agent, an MCP client and two MCP servers connect. Label what each server exposes.

## Common mistakes

- Confusing MCP with a specific product
- Assuming every MCP server is safe to install

## Check your understanding

1. What are the three kinds of thing an MCP server can expose?
2. What problem does MCP solve?

## Learn more from official sources

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** what mcp is, intro to mcp, what mcp is best practices, what mcp is design patterns, what mcp is trade-offs, what mcp is implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [Connect an MCP server](../exercises/exercise-intro-to-mcp.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/what-mcp-is>
