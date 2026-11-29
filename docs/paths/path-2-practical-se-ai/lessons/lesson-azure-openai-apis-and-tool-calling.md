---
contentType: lesson
lessonId: lesson-azure-openai-apis-and-tool-calling
pathId: path-2
moduleId: module-building-with-llms
title: Azure OpenAI APIs & tool calling
objectives:
  - Calling chat completions from C#
  - Defining tools with JSON schemas and running them safely
  - Structured output for reliable parsing
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Azure OpenAI APIs & tool calling

Module: [Building with LLMs](../modules/module-building-with-llms.md)

_Where this fits: After how llms work, this lesson moves to azure openai apis & tool calling so you can apply the previous concept with more depth and better engineering judgment._

The Azure OpenAI APIs let your app call models securely. Tool calling lets the model ask your code to look things up or take actions.

## Key concepts

- Calling chat completions from C#
- Defining tools with JSON schemas and running them safely
- Structured output for reliable parsing

## Diagram

**Azure Openai APIs And Tool Calling.** Visual map for Azure Openai APIs And Tool Calling: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nAzure Openai APIs And Tool Calling]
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

### Real-world example: Azure OpenAI APIs & tool calling

In building with llms, teams use azure openai apis & tool calling to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build an endpoint that answers questions about your events, with one tool that looks up an event by name. Validate the tool’s arguments before running it.

## Common mistakes

- Running tool calls without validating arguments
- Parsing free text instead of using structured output

## Check your understanding

1. What does the model return when it wants a tool called?
2. Why validate tool arguments?

## Learn more from official sources

- [Function calling with Azure OpenAI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/function-calling)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** azure openai apis & tool calling, building with llms, azure openai apis & tool calling best practices, azure openai apis & tool calling design patterns, azure openai apis & tool calling trade-offs, azure openai apis & tool calling implementation checklist.

**Further reading:**

- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [GitHub Docs](https://docs.github.com/)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)

Next: the module lab, [Ask your documents](../exercises/exercise-building-with-llms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/azure-openai-apis-and-tool-calling>
