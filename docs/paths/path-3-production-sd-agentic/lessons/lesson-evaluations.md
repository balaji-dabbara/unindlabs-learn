---
contentType: lesson
lessonId: lesson-evaluations
pathId: path-3
moduleId: module-production-rag-and-llmops
title: Evaluations
objectives:
  - Evaluation sets with expected answers and sources
  - 'Metrics: groundedness, relevance and correctness'
  - Running evaluations automatically on every change
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Evaluations

Module: [Production RAG & LLMOps](../modules/module-production-rag-and-llmops.md)

_Where this fits: After retrieval with azure ai search, this lesson moves to evaluations so you can apply the previous concept with more depth and better engineering judgment._

Evaluations measure AI quality systematically, so that changes to prompts, models or data can be judged by evidence instead of impressions.

## Key concepts

- Evaluation sets with expected answers and sources
- Metrics: groundedness, relevance and correctness
- Running evaluations automatically on every change

## Diagram

**Evaluations.** Evaluation sets with expected answers and sources; Metrics: groundedness, relevance and correctness

```mermaid
flowchart LR
changes[Prompt, model or index change] --> suite[Evaluation dataset]
suite --> run[Run fixed questions]
run --> metrics[Groundedness, relevance and correctness]
run --> safety[Refusal and permission tests]
metrics --> threshold{Quality thresholds pass?}
safety --> threshold
threshold -->|yes| deploy[Promote candidate]
threshold -->|no| investigate[Inspect failed examples]
investigate --> changes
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

### Real-world example: Evaluations

In production rag & llmops, teams use evaluations to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build an evaluation set of at least 30 questions, score your system on groundedness and correctness, and run it in CI.

## Common mistakes

- Evaluation sets that are too small or too easy
- Changing prompts without re-running evaluations

## Check your understanding

1. What is groundedness?
2. Why run evaluations in CI?

## Learn more from official sources

- [Evaluation of generative AI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-approach-gen-ai)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** evaluations, production rag & llmops, evaluations best practices, evaluations design patterns, evaluations trade-offs, evaluations implementation checklist.

**Further reading:**

- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Evaluate and monitor RAG](../exercises/exercise-production-rag-and-llmops.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/evaluations>
