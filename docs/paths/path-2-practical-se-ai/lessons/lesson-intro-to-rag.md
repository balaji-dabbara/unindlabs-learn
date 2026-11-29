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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Intro to RAG

Module: [Building with LLMs](../modules/module-building-with-llms.md)

Retrieval-augmented generation (RAG) gives the model relevant passages from your own data so that answers are grounded and can cite sources.

## Key concepts

- Retrieve, then generate with the retrieved context
- Citing sources and refusing when there is no good evidence
- Measuring quality with a test set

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

Next: the module lab, [Ask your documents](../exercises/exercise-building-with-llms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/intro-to-rag>
