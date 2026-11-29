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
