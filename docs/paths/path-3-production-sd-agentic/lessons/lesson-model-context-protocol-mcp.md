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
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Model Context Protocol (MCP)

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

_Where this fits: This module begins with model context protocol (mcp), setting the foundation for everything that follows in mcp & ai integrations. Focus on understanding the reasoning first, then map each idea to your project work._

In production, MCP is how you expose your systems to agents in a standard, controllable way. This lesson goes deeper into the protocol’s design.

## Key concepts

- Transports: local stdio and remote HTTP
- Tools, resources, prompts and capabilities
- Authorisation for remote servers

## Diagram

**Model Context Protocol MCP.** Visual map for Model Context Protocol MCP: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nModel Context Protocol MCP]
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

### Real-world example: Model Context Protocol (MCP)

In mcp & ai integrations, teams use model context protocol (mcp) to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [The C4 model](https://c4model.com/)

## Explore further

**Words to search for:** model context protocol (mcp), mcp & ai integrations, model context protocol (mcp) best practices, model context protocol (mcp) design patterns, model context protocol (mcp) trade-offs, model context protocol (mcp) implementation checklist.

**Further reading:**

- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [MDN Web Docs](https://developer.mozilla.org/en-US/)

Next: the module lab, [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/model-context-protocol-mcp>
