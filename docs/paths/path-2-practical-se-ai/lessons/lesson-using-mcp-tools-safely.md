---
contentType: lesson
lessonId: lesson-using-mcp-tools-safely
pathId: path-2
moduleId: module-intro-to-mcp
title: Using MCP tools safely
objectives:
  - Least-privilege permissions for each tool
  - Approving actions that change data
  - Untrusted content in tool results can carry instructions
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Using MCP tools safely

Module: [Intro to MCP](../modules/module-intro-to-mcp.md)

Tools give agents power, and power needs limits. Safe MCP use means least privilege, human approval for risky actions and awareness of injected instructions.

## Key concepts

- Least-privilege permissions for each tool
- Approving actions that change data
- Untrusted content in tool results can carry instructions

## Try it

List every tool your agent can use, mark each as read or write, remove any it does not need and write down two ways it could be misused.

## Common mistakes

- Auto-approving every tool call
- Trusting text returned by a tool as if it came from the user

## Check your understanding

1. Why require approval for write actions?
2. How can a tool result attack an agent?

## Learn more from official sources

- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)

Next: the module lab, [Connect an MCP server](../exercises/exercise-intro-to-mcp.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/using-mcp-tools-safely>
