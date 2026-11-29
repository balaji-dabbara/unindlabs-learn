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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Retrieval with Azure AI Search

Module: [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md)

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

Next: the module lab, [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/retrieval-with-azure-ai-search>
