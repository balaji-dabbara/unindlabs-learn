---
contentType: lesson
lessonId: lesson-model-context-protocol-mcp
pathId: path-3
moduleId: module-mcp-and-ai-integrations
title: Model Context Protocol (MCP)
objectives:
  - 'Transports: local stdio and remote HTTP'
  - 'Tools, resources, prompts and capabilities'
  - Authorisation for remote servers
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Model Context Protocol (MCP)

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

In production, MCP is how you expose your systems to agents in a standard, controllable way. This lesson goes deeper into the protocol’s design.

## Key concepts

- Transports: local stdio and remote HTTP
- Tools, resources, prompts and capabilities
- Authorisation for remote servers

## Try it

Read the MCP specification overview and document which transport and authorisation approach your server will use, and why.

## Common mistakes

- Exposing internal APIs through MCP without authorisation
- Choosing a transport without thinking about deployment

## Check your understanding

1. When would you use a remote MCP server?
2. How do capabilities work in MCP?

## Learn more from official sources

- [Model Context Protocol](https://modelcontextprotocol.io/)

Next: the module lab, [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/model-context-protocol-mcp>
