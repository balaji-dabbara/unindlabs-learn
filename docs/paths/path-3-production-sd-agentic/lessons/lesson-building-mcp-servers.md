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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Building MCP servers

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

Building an MCP server turns your API into tools any compatible agent can use. Clear tools and strict validation are what make it safe and useful.

## Key concepts

- Using an official MCP SDK
- Defining tools with input schemas and clear descriptions
- Validating input and returning useful errors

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

Next: the module lab, [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/building-mcp-servers>
