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

**Azure Openai APIs And Tool Calling.** Calling chat completions from C#; Defining tools with JSON schemas and running them safely

```mermaid
sequenceDiagram
participant App
participant Model as Azure OpenAI model
participant Tool as Application tool
App->>Model: Messages plus JSON tool schema
Model-->>App: Tool call name and arguments
App->>App: Validate schema and authorise action
App->>Tool: Execute allowed operation
Tool-->>App: Result data
App->>Model: Tool result message
Model-->>App: User-facing response
Note over App,Tool: Model proposes and the application enforces permissions
```

## In the real world

_Real products are simplified here to show the idea._

### Restricting a model-requested lookup tool

A model proposes `getEvent` with an event ID and date range. The application validates the JSON schema, checks that the signed-in user may view that event, and runs a read-only query; a model-generated tool call is a proposal, not permission to access data.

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
