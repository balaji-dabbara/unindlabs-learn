---
contentType: exercise
exerciseId: exercise-production-rag-and-llmops
pathId: path-3
moduleId: module-production-rag-and-llmops
title: Evaluate and monitor RAG
task: Measure the quality of a RAG system continuously and stop regressions reaching users.
acceptanceCriteria:
  - 'Metrics are tracked over time, not measured once.'
  - A prompt or model change that lowers quality is blocked.
  - The cost per request is known.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Evaluate and monitor RAG

Module: [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md)

Measure the quality of a RAG system continuously and stop regressions reaching users.

## Tasks

1. Build an evaluation set with expected answers and sources.
2. Measure retrieval quality, groundedness and answer quality.
3. Track cost and latency for every request.
4. Add a quality gate to CI that fails on a regression.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Metrics are tracked over time, not measured once.
- A prompt or model change that lowers quality is blocked.
- The cost per request is known.

## Estimated time

About 4 h of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

A/B test two retrieval settings.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/production-rag-and-llmops>
