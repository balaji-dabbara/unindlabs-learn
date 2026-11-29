---
contentType: project-brief
projectId: project-rag-assistant-over-your-own-documents
pathId: path-2
title: RAG assistant over your own documents
problemStatement: 'Students waste time searching course handbooks and policies. Build an assistant that answers questions over a set of documents using Azure OpenAI and Azure AI Search, citing its sources.'
deliverables:
  - A RAG endpoint that answers questions with citations
  - An evaluation set of at least 20 questions with expected answers and a scored report
  - 'Security tests for unsupported questions, hostile retrieved content and document-level access controls'
  - A logging and telemetry note showing how sensitive prompt content is excluded
  - An AGENTS.md and at least one agent-delivered pull request in the repository
evaluationCriteria:
  - Every answer cites its sources and the assistant refuses when evidence is missing
  - The evaluation score is recorded and failures are analysed
  - Hostile retrieved text cannot bypass tool permissions or document access filters
  - Telemetry is useful for debugging without recording secrets or sensitive user content
  - No keys or secrets in code
  - Agent-written code went through the same review as human code
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Project brief: RAG assistant over your own documents

Milestone project for [Engineer with AI](../milestones/milestone-ai-engineering.md), reviewed by a mentor before you move on.

## Problem

Students waste time searching course handbooks and policies. Build an assistant that answers questions over a set of documents using Azure OpenAI and Azure AI Search, citing its sources.

## Deliverables

- A RAG endpoint that answers questions with citations
- An evaluation set of at least 20 questions with expected answers and a scored report
- Security tests for unsupported questions, hostile retrieved content and document-level access controls
- A logging and telemetry note showing how sensitive prompt content is excluded
- An AGENTS.md and at least one agent-delivered pull request in the repository

## How it is assessed

- Every answer cites its sources and the assistant refuses when evidence is missing
- The evaluation score is recorded and failures are analysed
- Hostile retrieved text cannot bypass tool permissions or document access filters
- Telemetry is useful for debugging without recording secrets or sensitive user content
- No keys or secrets in code
- Agent-written code went through the same review as human code

## Modules that prepare you

- [Coding agents](../modules/module-coding-agents.md), lab [Agent sprint](../exercises/exercise-coding-agents.md)
- [Building with LLMs](../modules/module-building-with-llms.md), lab [Ask your documents](../exercises/exercise-building-with-llms.md)
- [Intro to MCP](../modules/module-intro-to-mcp.md), lab [Connect an MCP server](../exercises/exercise-intro-to-mcp.md)
