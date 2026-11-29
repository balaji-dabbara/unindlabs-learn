---
contentType: lesson
lessonId: lesson-ai-applications
pathId: path-1
moduleId: module-types-of-applications
title: AI applications
objectives:
  - The app sends a prompt to a model API and gets a response
  - 'Good AI apps add your own data, rules and checks around the model'
  - 'Model answers can be wrong, so apps must handle that'
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: AI applications

Module: [Types of applications](../modules/module-types-of-applications.md)

_Where this fits: The last application type is the newest: applications built around AI models. They are built from the same parts as everything else, plus one more service._

AI applications use models, such as large language models, to understand text, answer questions or generate content. They are built like other apps, with an extra service: the model.

## Key concepts

- The app sends a prompt to a model API and gets a response
- Good AI apps add your own data, rules and checks around the model
- Model answers can be wrong, so apps must handle that

## Diagram

**How an AI application works.** The app sends a prompt to a model, then checks the answer before showing it, because model answers can be wrong.

```mermaid
flowchart LR
  user(["User question"])
  app["AI app"]
  prompt["Prompt with rules<br/>and context"]
  model{{"AI model"}}
  check["Check the answer"]
  out["Answer shown<br/>to the user"]
  user --> app --> prompt --> model
  model --> check --> out
  class user user
  class app client
  class prompt,check service
  class model agent
  class out data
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

### ChatGPT, Microsoft Copilot and Google Gemini

These assistants send your message to a large language model and show its answer. Many other apps now use the same idea, such as a shopping site summarising product reviews.

### Cloud AI services

Azure OpenAI, Amazon Bedrock and Google Vertex AI let developers call AI models from their own apps through an API, with the provider running the model.

## Try it

Use an AI assistant and write down what you typed, what came back and one way an app could check the answer.

## Common mistakes

- Treating model output as always correct
- Sending private data to a model without permission

## Check your understanding

1. What does an AI application send to the model?
2. Why does an AI app need checks around the model?

## Learn more from official sources

- [Azure OpenAI documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

## Explore further

**Ways AI shows up inside applications**

| Pattern | What it does | Example |
| --- | --- | --- |
| Chat assistant | Answers questions in conversation | A support bot on a shopping site |
| Retrieval-augmented generation | Finds your documents, then answers from them | An HR policy assistant |
| Classification or extraction | Turns text into labels or fields | Reading invoice totals from emails |
| Agent | Plans steps and calls tools to finish a task | A coding assistant that runs tests |

**Words to search for:** large language model (LLM), prompt, token, context window, retrieval-augmented generation (RAG), embedding, hallucination, AI agent.

**Further reading:**

- [What is generative AI? (AWS)](https://aws.amazon.com/what-is/generative-ai/)
- [Retrieval-augmented generation in Azure AI Search (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [Building effective agents (Anthropic)](https://www.anthropic.com/research/building-effective-agents)
- [Generative AI for beginners (Microsoft, GitHub)](https://github.com/microsoft/generative-ai-for-beginners)

Next: the module lab, [Classify real software](../exercises/exercise-types-of-applications.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/ai-applications>
