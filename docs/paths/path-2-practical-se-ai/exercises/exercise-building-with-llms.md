---
contentType: exercise
exerciseId: exercise-building-with-llms
pathId: path-2
moduleId: module-building-with-llms
title: Ask your documents
task: 'Build a question-answering feature over your own documents, and measure how good it really is.'
acceptanceCriteria:
  - Every answer cites its sources.
  - 'The score on your test set is recorded, and each failure is analysed.'
  - No prompts with secrets and no keys are in source code.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Ask your documents

Module: [Building with LLMs](../modules/module-building-with-llms.md)

Build a question-answering feature over your own documents, and measure how good it really is.

## Tasks

1. Index a set of documents with embeddings in Azure AI Search.
2. Build an endpoint that answers questions and cites its sources.
3. Add one tool call, such as looking up a record in your database.
4. Build a test set of 20 questions with expected answers and score your system.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every answer cites its sources.
- The score on your test set is recorded, and each failure is analysed.
- No prompts with secrets and no keys are in source code.

## Estimated time

About 3 h 15 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Compare two chunking strategies on your test set.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/building-with-llms>
