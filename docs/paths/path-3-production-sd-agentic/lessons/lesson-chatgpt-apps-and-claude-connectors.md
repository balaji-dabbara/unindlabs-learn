---
contentType: lesson
lessonId: lesson-chatgpt-apps-and-claude-connectors
pathId: path-3
moduleId: module-agents-and-apps-on-platforms
title: ChatGPT apps & Claude connectors
objectives:
  - Exposing your service through MCP for chat platforms
  - Authentication and user consent
  - Designing tools for conversational use
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: ChatGPT apps & Claude connectors

Module: [Agents & apps on platforms](../modules/module-agents-and-apps-on-platforms.md)

_Where this fits: After microsoft teams agents, this lesson moves to chatgpt apps & claude connectors so you can apply the previous concept with more depth and better engineering judgment._

ChatGPT apps and Claude connectors let users reach your service from inside AI assistants, often through MCP.

## Key concepts

- Exposing your service through MCP for chat platforms
- Authentication and user consent
- Designing tools for conversational use

## Diagram

**Chatgpt Apps And Claude Connectors.** Visual map for Chatgpt Apps And Claude Connectors: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nChatgpt Apps And Claude Connectors]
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

### Real-world example: ChatGPT apps & Claude connectors

In agents & apps on platforms, teams use chatgpt apps & claude connectors to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Expose your MCP server to a chat platform in developer mode, sign a user in and complete a task from a conversation.

## Common mistakes

- Tools designed for code that confuse a chat user
- Weak consent screens

## Check your understanding

1. How do chat-platform apps use MCP?
2. What should users consent to?

## Learn more from official sources

- [Apps SDK (OpenAI)](https://developers.openai.com/apps-sdk)
- [Model Context Protocol](https://modelcontextprotocol.io/)

## Explore further

**Words to search for:** chatgpt apps & claude connectors, agents & apps on platforms, chatgpt apps & claude connectors best practices, chatgpt apps & claude connectors design patterns, chatgpt apps & claude connectors trade-offs, chatgpt apps & claude connectors implementation checklist.

**Further reading:**

- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [Architecture Decision Records](https://adr.github.io/)
- [ASP.NET Core documentation](https://learn.microsoft.com/en-us/aspnet/core/)

Next: the module lab, [Publish an agent](../exercises/exercise-agents-and-apps-on-platforms.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/chatgpt-apps-and-claude-connectors>
