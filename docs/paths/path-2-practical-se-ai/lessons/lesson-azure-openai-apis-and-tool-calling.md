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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Azure OpenAI APIs & tool calling

Module: [Building with LLMs](../modules/module-building-with-llms.md)

The Azure OpenAI APIs let your app call models securely. Tool calling lets the model ask your code to look things up or take actions.

## Key concepts

- Calling chat completions from C#
- Defining tools with JSON schemas and running them safely
- Structured output for reliable parsing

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

Next: the module lab, [Ask your documents](../exercises/exercise-building-with-llms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/azure-openai-apis-and-tool-calling>
