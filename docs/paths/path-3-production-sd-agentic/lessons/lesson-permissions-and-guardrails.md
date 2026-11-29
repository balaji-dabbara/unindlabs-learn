---
contentType: lesson
lessonId: lesson-permissions-and-guardrails
pathId: path-3
moduleId: module-mcp-and-ai-integrations
title: Permissions & guardrails
objectives:
  - Separate read and write permissions
  - Input and output filtering
  - Rate limits and spending limits
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Permissions & guardrails

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

_Where this fits: After connecting agents to tools & data, this lesson moves to permissions & guardrails so you can apply the previous concept with more depth and better engineering judgment._

Guardrails keep agents within safe limits: what they may do, what they may say and what they must refuse.

## Key concepts

- Separate read and write permissions
- Input and output filtering
- Rate limits and spending limits

## Diagram

**Permissions And Guardrails.** Visual map for Permissions And Guardrails: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nPermissions And Guardrails]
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

### Real-world example: Permissions & guardrails

In mcp & ai integrations, teams use permissions & guardrails to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Split your tools into read and write permissions, add content filtering on output and a limit on how many actions an agent can take per session.

## Common mistakes

- Guardrails only in the prompt
- No limits on cost or actions

## Check your understanding

1. Why are prompt-only guardrails weak?
2. What limits should a production agent have?

## Learn more from official sources

- [Azure AI Content Safety (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/)
- [Model Context Protocol](https://modelcontextprotocol.io/)

## Explore further

**Words to search for:** permissions & guardrails, mcp & ai integrations, permissions & guardrails best practices, permissions & guardrails design patterns, permissions & guardrails trade-offs, permissions & guardrails implementation checklist.

**Further reading:**

- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [GitHub Docs](https://docs.github.com/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)

Next: the module lab, [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/permissions-and-guardrails>
