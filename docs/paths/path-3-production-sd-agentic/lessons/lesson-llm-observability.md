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
estimatedEffort: about 50 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: LLM observability

Module: [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md)

_Where this fits: After evaluations, this lesson moves to llm observability so you can apply the previous concept with more depth and better engineering judgment._

LLM observability means seeing every prompt, response, tool call, token count and latency in production, so you can debug quality and cost problems.

## Key concepts

- Tracing model calls and tool calls
- Tracking tokens, cost and latency
- Privacy when logging prompts and responses

## Diagram

**LLM Observability.** Visual map for LLM Observability: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nLLM Observability]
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

### Real-world example: LLM observability

In production rag & llmops, teams use llm observability to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** llm observability, production rag & llmops, llm observability best practices, llm observability design patterns, llm observability trade-offs, llm observability implementation checklist.

**Further reading:**

- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

Next: the module lab, [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/llm-observability>
