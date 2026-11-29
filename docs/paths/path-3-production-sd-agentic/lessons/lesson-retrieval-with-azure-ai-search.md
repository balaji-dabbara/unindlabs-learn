---
contentType: lesson
lessonId: lesson-retrieval-with-azure-ai-search
pathId: path-3
moduleId: module-production-rag-and-llmops
title: Retrieval with Azure AI Search
objectives:
  - Chunking strategies and metadata
  - Hybrid search and semantic ranking
  - Filtering by user permissions
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Retrieval with Azure AI Search

Module: [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md)

_Where this fits: This module begins with retrieval with azure ai search, setting the foundation for everything that follows in production rag & llmops. Focus on understanding the reasoning first, then map each idea to your project work._

Production RAG lives or dies on retrieval. Tuning indexing, chunking and ranking in Azure AI Search is where most quality gains come from.

## Key concepts

- Chunking strategies and metadata
- Hybrid search and semantic ranking
- Filtering by user permissions

## Diagram

**Production retrieval pipeline.** Hybrid search combines keyword and vector results, semantic ranking reorders them, and a security filter removes anything the user may not see before the model answers.

```mermaid
flowchart LR
  q(["User question"])
  kw["Keyword search"]
  vec["Vector search"]
  rank["Semantic ranker"]
  filter[["Security filter<br/>user permissions"]]
  llm{{"Model answers<br/>with citations"}}
  eval["Evaluations<br/>quality gate in CI"]
  q --> kw
  q --> vec
  kw --> rank
  vec --> rank
  rank --> filter
  filter -->|"allowed chunks"| llm
  llm -->|"scored"| eval
  class q user
  class kw,vec,rank service
  class filter queue
  class llm agent
  class eval external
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

### Real-world example: Retrieval with Azure AI Search

In production rag & llmops, teams use retrieval with azure ai search to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Compare two chunking strategies and hybrid versus vector search on your evaluation set, and keep the configuration that scores best.

## Common mistakes

- Tuning prompts when retrieval is the real problem
- Returning documents the user is not allowed to see

## Check your understanding

1. Why does chunking affect answer quality?
2. How do you enforce permissions in retrieval?

## Learn more from official sources

- [RAG in Azure AI Search (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)

## Explore further

**Words to search for:** retrieval with azure ai search, production rag & llmops, retrieval with azure ai search best practices, retrieval with azure ai search design patterns, retrieval with azure ai search trade-offs, retrieval with azure ai search implementation checklist.

**Further reading:**

- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/retrieval-with-azure-ai-search>
