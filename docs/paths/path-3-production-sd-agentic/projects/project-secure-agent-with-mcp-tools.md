---
contentType: project-brief
projectId: project-secure-agent-with-mcp-tools
pathId: path-3
title: Secure agent with MCP tools
problemStatement: 'A support team wants an AI agent that can look up bookings and raise refunds without creating new risks. Build an agent that uses your own MCP server, with approvals, guardrails, red-team tests and evaluations.'
deliverables:
  - An agent built with Microsoft Agent Framework and an MCP server over your API
  - Approval steps before every write action
  - An automated red-team suite and evaluation set running in CI
evaluationCriteria:
  - No write action happens without approval
  - No attack in the red-team suite succeeds after fixes
  - Every step and tool call is logged
  - Tools enforce least privilege and validate input
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Secure agent with MCP tools

Milestone project for [Build agentic AI](../milestones/milestone-agentic-ai.md), reviewed by a mentor before you move on.

## Problem

A support team wants an AI agent that can look up bookings and raise refunds without creating new risks. Build an agent that uses your own MCP server, with approvals, guardrails, red-team tests and evaluations.

## Deliverables

- An agent built with Microsoft Agent Framework and an MCP server over your API
- Approval steps before every write action
- An automated red-team suite and evaluation set running in CI

## How it is assessed

- No write action happens without approval
- No attack in the red-team suite succeeds after fixes
- Every step and tool call is logged
- Tools enforce least privilege and validate input

## Modules that prepare you

- [Agentic AI systems](../modules/module-agentic-ai-systems.md), lab [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md)
- [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md), lab [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md)
- [AI security](../modules/module-ai-security.md), lab [Red-team your agent](../exercises/exercise-ai-security.md)
- [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md), lab [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md)
