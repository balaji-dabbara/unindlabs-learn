---
contentType: lesson
lessonId: lesson-how-llms-work
pathId: path-2
moduleId: module-building-with-llms
title: How LLMs work
objectives:
  - 'Tokens, context windows and temperature'
  - Why models can sound confident and still be wrong
  - 'System, user and assistant messages'
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: How LLMs work

Module: [Building with LLMs](../modules/module-building-with-llms.md)

_Where this fits: This module begins with how llms work, setting the foundation for everything that follows in building with llms. Focus on understanding the reasoning first, then map each idea to your project work._

Large language models predict the next token based on patterns learned from huge amounts of text. Understanding this explains both their strengths and their failures.

## Key concepts

- Tokens, context windows and temperature
- Why models can sound confident and still be wrong
- System, user and assistant messages

## Diagram

**How Llms Work.** Visual map for How Llms Work: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nHow Llms Work]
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

### Real-world example: How LLMs work

In building with llms, teams use how llms work to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Send the same prompt with different temperatures and context, and record how the answers change. Note one example of a confident wrong answer.

## Common mistakes

- Treating model output as facts from a database
- Ignoring context window limits

## Check your understanding

1. What is a token?
2. Why do LLMs sometimes invent facts?

## Learn more from official sources

- [Azure OpenAI documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** how llms work, building with llms, how llms work best practices, how llms work design patterns, how llms work trade-offs, how llms work implementation checklist.

**Further reading:**

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [React documentation](https://react.dev/)

Next: the module lab, [Ask your documents](../exercises/exercise-building-with-llms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/how-llms-work>
