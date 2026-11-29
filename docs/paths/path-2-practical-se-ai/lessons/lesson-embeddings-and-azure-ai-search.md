---
contentType: lesson
lessonId: lesson-embeddings-and-azure-ai-search
pathId: path-2
moduleId: module-building-with-llms
title: Embeddings & Azure AI Search
objectives:
  - What embeddings are and how similarity works
  - Chunking documents and indexing them
  - 'Vector, keyword and hybrid search'
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Embeddings & Azure AI Search

Module: [Building with LLMs](../modules/module-building-with-llms.md)

_Where this fits: After azure openai apis & tool calling, this lesson moves to embeddings & azure ai search so you can apply the previous concept with more depth and better engineering judgment._

Embeddings turn text into vectors so that you can find passages by meaning, not just keywords. Azure AI Search stores and searches them at scale.

## Key concepts

- What embeddings are and how similarity works
- Chunking documents and indexing them
- Vector, keyword and hybrid search

## Diagram

**Embeddings And Azure AI Search.** Visual map for Embeddings And Azure AI Search: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nEmbeddings And Azure AI Search]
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

### Real-world example: Embeddings & Azure AI Search

In building with llms, teams use embeddings & azure ai search to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Chunk and index a set of documents with embeddings, then compare keyword, vector and hybrid search results for five questions.

## Common mistakes

- Chunks so large that the relevant part is diluted
- Assuming vector search always beats keyword search

## Check your understanding

1. What does an embedding represent?
2. When is hybrid search useful?

## Learn more from official sources

- [Understand embeddings (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/understand-embeddings)
- [Azure AI Search documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/)

## Explore further

**Words to search for:** embeddings & azure ai search, building with llms, embeddings & azure ai search best practices, embeddings & azure ai search design patterns, embeddings & azure ai search trade-offs, embeddings & azure ai search implementation checklist.

**Further reading:**

- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Ask your documents](../exercises/exercise-building-with-llms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/embeddings-and-azure-ai-search>
