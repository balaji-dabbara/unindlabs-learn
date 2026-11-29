---
contentType: exercise
exerciseId: exercise-mcp-and-ai-integrations
pathId: path-3
moduleId: module-mcp-and-ai-integrations
title: Ship an MCP server
task: 'Expose your own API to agents through MCP, safely.'
acceptanceCriteria:
  - Tools reject invalid or out-of-scope input.
  - Read and write tools have separate permissions.
  - The tests run in CI.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Ship an MCP server

Module: [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md)

Expose your own API to agents through MCP, safely.

## Tasks

1. Build an MCP server that exposes tools over your own API.
2. Scope permissions per tool and validate every input.
3. Connect it to your agent and to a coding assistant.
4. Write contract tests for each tool.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Tools reject invalid or out-of-scope input.
- Read and write tools have separate permissions.
- The tests run in CI.

## Estimated time

About 4 h 45 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add OAuth so each user only reaches their own data.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/mcp-and-ai-integrations>
