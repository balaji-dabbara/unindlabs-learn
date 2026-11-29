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

**Connecting An Agent To MCP Servers.** Configuring MCP servers in a client; Local versus remote servers

```mermaid
sequenceDiagram
participant Host as MCP host
participant Client as MCP client
participant Server as MCP server
participant Tool
Host->>Client: Load configured server
Client->>Server: Initialise and negotiate capabilities
Server-->>Client: Tools and resources
Client->>Server: tools/list
Client->>Server: tools/call with validated arguments
Server->>Tool: Execute under scoped identity
Tool-->>Server: Result
Server-->>Client: Structured result
Client-->>Host: Present result for agent
```

## In the real world

_Real products are simplified here to show the idea._

### Reviewing a remote server's requested access

Before connecting an agent to a hosted issue-tracker MCP server, a developer checks its origin, authentication flow and requested scopes. They grant read access for issue triage, keep write actions disabled for the exercise, and record how credentials are revoked after the lab.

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
