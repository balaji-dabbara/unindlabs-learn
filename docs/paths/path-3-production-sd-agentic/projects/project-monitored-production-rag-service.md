---
contentType: project-brief
projectId: project-monitored-production-rag-service
pathId: path-3
title: Monitored production RAG service
problemStatement: 'The support team’s knowledge assistant must stay accurate, fast and affordable as content changes. Run a production RAG service with continuous quality, cost and latency monitoring.'
deliverables:
  - A RAG service with tuned retrieval in Azure AI Search
  - An evaluation set and a CI quality gate
  - 'A dashboard of quality, cost and latency per request'
evaluationCriteria:
  - A change that lowers quality is blocked by CI
  - Cost and latency per request are known and tracked
  - Answers are grounded and cite sources
  - Personal data is redacted from logs
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: Monitored production RAG service

Milestone project for [Build agentic AI](../milestones/milestone-agentic-ai.md), reviewed by a mentor before you move on.

## Problem

The support team’s knowledge assistant must stay accurate, fast and affordable as content changes. Run a production RAG service with continuous quality, cost and latency monitoring.

## Deliverables

- A RAG service with tuned retrieval in Azure AI Search
- An evaluation set and a CI quality gate
- A dashboard of quality, cost and latency per request

## How it is assessed

- A change that lowers quality is blocked by CI
- Cost and latency per request are known and tracked
- Answers are grounded and cite sources
- Personal data is redacted from logs

## Modules that prepare you

- [Agentic AI systems](../modules/module-agentic-ai-systems.md), lab [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md)
- [MCP & AI integrations](../modules/module-mcp-and-ai-integrations.md), lab [Ship an MCP server](../exercises/exercise-mcp-and-ai-integrations.md)
- [AI security](../modules/module-ai-security.md), lab [Red-team your agent](../exercises/exercise-ai-security.md)
- [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md), lab [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md)
