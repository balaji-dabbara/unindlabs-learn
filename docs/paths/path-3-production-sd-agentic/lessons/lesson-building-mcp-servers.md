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

**Building MCP Servers.** Using an official MCP SDK; Defining tools with input schemas and clear descriptions

```mermaid
sequenceDiagram
participant Client as MCP client
participant Server as SDK server
participant Schema as Input schema
participant Handler as Tool handler
Client->>Server: Initialise and discover tools
Server-->>Client: Tool name, description and schema
Client->>Server: Call tool with arguments
Server->>Schema: Validate types and bounds
alt valid and authorised
  Schema->>Handler: Invoke bounded operation
  Handler-->>Server: Structured content
else invalid or denied
  Schema-->>Server: Useful safe error
end
Server-->>Client: MCP result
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
