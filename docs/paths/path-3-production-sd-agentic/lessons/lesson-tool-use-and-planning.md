---
contentType: lesson
lessonId: lesson-tool-use-and-planning
pathId: path-3
moduleId: module-agentic-ai-systems
title: Tool use & planning
objectives:
  - 'Designing tools with clear names, schemas and descriptions'
  - Planning steps before acting
  - Stop conditions and step limits
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Tool use & planning

Module: [Agentic AI systems](../modules/module-agentic-ai-systems.md)

_Where this fits: After microsoft agent framework, this lesson moves to tool use & planning so you can apply the previous concept with more depth and better engineering judgment._

Agents get things done through tools. Clear tool definitions and planning make them reliable instead of erratic.

## Key concepts

- Designing tools with clear names, schemas and descriptions
- Planning steps before acting
- Stop conditions and step limits

## Diagram

**Tool Use And Planning.** Visual map for Tool Use And Planning: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nTool Use And Planning]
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

### Real-world example: Tool use & planning

In agentic ai systems, teams use tool use & planning to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Redesign a vague tool into two clear ones with strict schemas, then compare how often the agent chooses correctly before and after.

## Common mistakes

- One do-everything tool
- No stop conditions

## Check your understanding

1. What makes a tool easy for a model to use correctly?
2. Why set a maximum number of steps?

## Learn more from official sources

- [Function calling with Azure OpenAI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/function-calling)
- [Model Context Protocol](https://modelcontextprotocol.io/)

## Explore further

**Words to search for:** tool use & planning, agentic ai systems, tool use & planning best practices, tool use & planning design patterns, tool use & planning trade-offs, tool use & planning implementation checklist.

**Further reading:**

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)
- [Architecture Decision Records](https://adr.github.io/)

Next: the module lab, [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/tool-use-and-planning>
