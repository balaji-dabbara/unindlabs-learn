---
contentType: lesson
lessonId: lesson-connecting-agents-to-tools-and-data
pathId: path-3
moduleId: module-mcp-and-ai-integrations
title: Connecting agents to tools & data
objectives:
  - Choosing which data and actions to expose
  - Scoping access per user
  - Handling large results and pagination
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Connecting agents to tools & data

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

Connecting agents to real systems is where value and risk both live. Good integrations give agents just enough access and context.

## Key concepts

- Choosing which data and actions to expose
- Scoping access per user
- Handling large results and pagination

## Try it

Connect your agent to your MCP server and to a document source. Make sure each user’s agent can only reach that user’s data.

## Common mistakes

- One shared service account for every user
- Returning huge results that overflow the context

## Check your understanding

1. How do you scope agent access per user?
2. Why paginate tool results?

## Learn more from official sources

- [Model Context Protocol](https://modelcontextprotocol.io/)

Next: the module lab, [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/connecting-agents-to-tools-and-data>
