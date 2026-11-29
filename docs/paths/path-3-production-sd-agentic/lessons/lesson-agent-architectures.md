---
contentType: lesson
lessonId: lesson-agent-architectures
pathId: path-3
moduleId: module-agentic-ai-systems
title: Agent architectures
objectives:
  - 'Single agents, workflows and multi-agent systems'
  - 'The plan, act, observe loop'
  - When a fixed workflow beats an autonomous agent
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Agent architectures

Module: [Agentic AI systems](../modules/module-agentic-ai-systems.md)

_Where this fits: This module begins with agent architectures, setting the foundation for everything that follows in agentic ai systems. Focus on understanding the reasoning first, then map each idea to your project work._

An AI agent is a model in a loop: it reasons, chooses tools, acts and observes the results. Choosing the right architecture keeps agents useful and controllable.

## Key concepts

- Single agents, workflows and multi-agent systems
- The plan, act, observe loop
- When a fixed workflow beats an autonomous agent

## Diagram

**The agent loop.** The model plans a step, calls a tool, observes the result and decides whether to continue. Stop conditions and step limits keep the loop bounded.

```mermaid
flowchart LR
  user(["User goal"])
  agent{{"Agent<br/>plan next step"}}
  tools["Tools<br/>APIs, search, MCP"]
  observe[["Observe result"]]
  done[("Answer or stop<br/>step limit reached")]
  user --> agent
  agent -->|"call tool"| tools
  tools --> observe
  observe -.->|"continue"| agent
  agent -->|"goal met"| done
  class user user
  class agent agent
  class tools service
  class observe queue
  class done data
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

### Real-world example: Agent architectures

In agentic ai systems, teams use agent architectures to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

For a support-triage task, design both a fixed workflow and an autonomous agent. Compare their reliability, cost and risk in a short table.

## Common mistakes

- Using an autonomous agent where a simple workflow would do
- No limit on loop iterations

## Check your understanding

1. What is the agent loop?
2. When is a deterministic workflow better?

## Learn more from official sources

- [Microsoft Agent Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

## Explore further

**Words to search for:** agent architectures, agentic ai systems, agent architectures best practices, agent architectures design patterns, agent architectures trade-offs, agent architectures implementation checklist.

**Further reading:**

- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Google Cloud Architecture Framework](https://cloud.google.com/architecture/framework)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)

Next: the module lab, [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/agent-architectures>
