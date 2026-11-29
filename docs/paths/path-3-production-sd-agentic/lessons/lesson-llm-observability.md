---
contentType: lesson
lessonId: lesson-llm-observability
pathId: path-3
moduleId: module-production-rag-and-llmops
title: LLM observability
objectives:
  - Tracing model calls and tool calls
  - 'Tracking tokens, cost and latency'
  - Privacy when logging prompts and responses
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: LLM observability

Module: [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md)

LLM observability means seeing every prompt, response, tool call, token count and latency in production, so you can debug quality and cost problems.

## Key concepts

- Tracing model calls and tool calls
- Tracking tokens, cost and latency
- Privacy when logging prompts and responses

## Try it

Trace every model and tool call in your service, build a view of cost and latency per request, and redact personal data from logs.

## Common mistakes

- Logging full prompts with personal data
- No visibility into which step was slow

## Check your understanding

1. What should you record for each model call?
2. How do you handle personal data in LLM logs?

## Learn more from official sources

- [OpenTelemetry documentation](https://opentelemetry.io/docs/)

Next: the module lab, [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/llm-observability>
