---
contentType: lesson
lessonId: lesson-multi-agent-workflows
pathId: path-3
moduleId: module-agentic-ai-systems
title: Multi-agent workflows
objectives:
  - Orchestrator and worker patterns
  - Passing context between agents
  - When multiple agents are worth the complexity
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Multi-agent workflows

Module: [Agentic AI systems](../modules/module-agentic-ai-systems.md)

_Where this fits: After tool use & planning, this lesson moves to multi-agent workflows so you can apply the previous concept with more depth and better engineering judgment._

Multi-agent workflows split work across specialised agents. They help with complex tasks but add coordination cost and new failure modes.

## Key concepts

- Orchestrator and worker patterns
- Passing context between agents
- When multiple agents are worth the complexity

## Diagram

**Multi Agent Workflows.** Orchestrator and worker patterns; Passing context between agents

```mermaid
flowchart LR
request[Complex request] --> orchestrator[Orchestrator owns plan and stop rules]
orchestrator --> workerA[Research worker: read-only]
orchestrator --> workerB[Implementation worker: scoped files]
workerA --> evidence[Evidence with sources]
workerB --> patch[Proposed patch]
evidence --> orchestrator
patch --> orchestrator
orchestrator --> review[Independent validation]
review --> result[Combined response]
context[Shared context budget] -. minimise hand-off data .-> workerA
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

### Real-world example: Multi-agent workflows

In agentic ai systems, teams use multi-agent workflows to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Split a task between a planner agent and a worker agent. Measure quality and cost against a single agent doing the same task.

## Common mistakes

- Adding agents without measuring benefit
- Losing important context between agents

## Check your understanding

1. What is an orchestrator agent?
2. What is the cost of adding more agents?

## Learn more from official sources

- [Microsoft Agent Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

## Explore further

**Words to search for:** multi-agent workflows, agentic ai systems, multi-agent workflows best practices, multi-agent workflows design patterns, multi-agent workflows trade-offs, multi-agent workflows implementation checklist.

**Further reading:**

- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [Git documentation](https://git-scm.com/doc)

Next: the module lab, [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/multi-agent-workflows>
