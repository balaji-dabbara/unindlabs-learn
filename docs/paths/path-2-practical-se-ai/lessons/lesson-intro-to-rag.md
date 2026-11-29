---
contentType: lesson
lessonId: lesson-intro-to-rag
pathId: path-2
moduleId: module-building-with-llms
title: Intro to RAG
objectives:
  - 'Retrieve, then generate with the retrieved context'
  - Citing sources and refusing when there is no good evidence
  - Measuring quality with a test set
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Intro to RAG

Module: [Building with LLMs](../modules/module-building-with-llms.md)

_Where this fits: After embeddings & azure ai search, this lesson moves to intro to rag so you can apply the previous concept with more depth and better engineering judgment._

Retrieval-augmented generation (RAG) gives the model relevant passages from your own data so that answers are grounded and can cite sources.

## Key concepts

- Retrieve, then generate with the retrieved context
- Citing sources and refusing when there is no good evidence
- Measuring quality with a test set

## Diagram

**Retrieval-augmented generation.** Documents are chunked and indexed ahead of time. At question time the app retrieves the most relevant chunks and asks the model to answer only from them, with citations.

```mermaid
flowchart LR
  docs[("Your documents")]
  embed["Chunk and embed"]
  index[("Azure AI Search<br/>vector index")]
  user(["User question"])
  app["Your API<br/>retrieve then prompt"]
  llm["Azure OpenAI<br/>chat model"]
  docs --> embed
  embed -->|"index"| index
  user --> app
  index -->|"top chunks"| app
  app -->|"question + chunks"| llm
  llm -.->|"answer with citations"| app
  class docs,index data
  class embed,app service
  class user user
  class llm external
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

### Real-world example: Intro to RAG

In building with llms, teams use intro to rag to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build a RAG endpoint that cites its sources. Create 20 test questions with expected answers, score the system and analyse every failure.

## Common mistakes

- Judging quality from a few hand-picked questions
- Letting the model answer when retrieval found nothing relevant

## Check your understanding

1. Why does RAG reduce invented answers?
2. How do you measure RAG quality?

## Learn more from official sources

- [RAG in Azure AI Search (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)

## Explore further

**Words to search for:** intro to rag, building with llms, intro to rag best practices, intro to rag design patterns, intro to rag trade-offs, intro to rag implementation checklist.

**Further reading:**

- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [Ask your documents](../exercises/exercise-building-with-llms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/intro-to-rag>
