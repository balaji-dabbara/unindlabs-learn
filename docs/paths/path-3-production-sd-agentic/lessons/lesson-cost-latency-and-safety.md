---
contentType: lesson
lessonId: lesson-cost-latency-and-safety
pathId: path-3
moduleId: module-production-rag-and-llmops
title: 'Cost, latency & safety'
objectives:
  - Choosing model sizes and caching responses
  - Streaming and parallel calls for latency
  - Content safety filtering
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Cost, latency & safety

Module: [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md)

_Where this fits: After llm observability, this lesson moves to cost, latency & safety so you can apply the previous concept with more depth and better engineering judgment._

Production AI must be good, fast, affordable and safe at the same time. Balancing those means measuring each and making deliberate trade-offs.

## Key concepts

- Choosing model sizes and caching responses
- Streaming and parallel calls for latency
- Content safety filtering

## Diagram

**Cost Latency And Safety.** Choosing model sizes and caching responses; Streaming and parallel calls for latency

```mermaid
flowchart TD
request[User request] --> route{Task complexity and risk}
route -->|simple| small[Smaller suitable model]
route -->|complex| capable[More capable model]
small --> cache{Safe cache hit?}
capable --> cache
cache -->|yes| response[Return cached response]
cache -->|no| parallel[Parallelise independent retrieval]
parallel --> stream[Stream response where appropriate]
stream --> safety[Content safety and output validation]
safety --> response
budget[Token and spend limits] --> route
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

### Real-world example: Cost, latency & safety

In production rag & llmops, teams use cost, latency & safety to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Cut the cost or latency of your RAG service by at least a fifth without lowering your evaluation score, and show the before and after numbers.

## Common mistakes

- Always using the largest model
- Optimising cost and silently losing quality

## Check your understanding

1. Name two ways to reduce LLM cost.
2. How do you check a cost saving did not hurt quality?

## Learn more from official sources

- [Azure AI Content Safety (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/)
- [GitHub Docs](https://docs.github.com/)

## Explore further

**Words to search for:** cost, latency & safety, production rag & llmops, cost, latency & safety best practices, cost, latency & safety design patterns, cost, latency & safety trade-offs, cost, latency & safety implementation checklist.

**Further reading:**

- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Model Context Protocol](https://modelcontextprotocol.io/)

Next: the module lab, [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/cost-latency-and-safety>
