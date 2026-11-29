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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Permissions & guardrails

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

Guardrails keep agents within safe limits: what they may do, what they may say and what they must refuse.

## Key concepts

- Separate read and write permissions
- Input and output filtering
- Rate limits and spending limits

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

Next: the module lab, [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/permissions-and-guardrails>
