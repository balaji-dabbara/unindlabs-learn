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
  - Unsupported questions are refused and hostile retrieved text cannot trigger an unauthorised tool action.
  - A test proves one user's document cannot be retrieved by another user; logs contain no secrets or sensitive prompt text.
  - No keys are stored in source code.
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
5. Test an unsupported question and a document containing hostile instructions; require abstention or safe handling rather than following retrieved instructions.
6. Apply document access filters before returning retrieval results, and ensure logs exclude prompts, personal data and secrets.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every answer cites its sources.
- The score on your test set is recorded, and each failure is analysed.
- Unsupported questions are refused and hostile retrieved text cannot trigger an unauthorised tool action.
- A test proves one user's document cannot be retrieved by another user; logs contain no secrets or sensitive prompt text.
- No keys are stored in source code.

## Estimated time

About 3 h 15 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Compare two chunking strategies on your test set.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/labs/building-with-llms>
