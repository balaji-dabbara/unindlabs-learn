---
contentType: lesson
lessonId: lesson-microsoft-agent-framework
pathId: path-3
moduleId: module-agentic-ai-systems
title: Microsoft Agent Framework
objectives:
  - Creating an agent with instructions and tools
  - Workflows that combine agents and steps
  - Observability and state
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Microsoft Agent Framework

Module: [Agentic AI systems](../modules/module-agentic-ai-systems.md)

_Where this fits: After agent architectures, this lesson moves to microsoft agent framework so you can apply the previous concept with more depth and better engineering judgment._

Microsoft Agent Framework provides building blocks for agents and multi-agent workflows in .NET and Python, including tools, memory and orchestration.

## Key concepts

- Creating an agent with instructions and tools
- Workflows that combine agents and steps
- Observability and state

## Diagram

**Microsoft Agent Framework.** Creating an agent with instructions and tools; Workflows that combine agents and steps

```mermaid
sequenceDiagram
participant App
participant Agent as Configured agent
participant Tool
participant Workflow
App->>Agent: Instructions plus user task
Agent->>Tool: Typed tool request
Tool-->>Agent: Result
Agent-->>Workflow: State or structured result
Workflow->>Workflow: Run next declared step
Workflow-->>App: Final result and trace data
Note over Agent,Workflow: Keep tools, workflow state and orchestration observable
```

## In the real world

_Real products are simplified here to show the idea._

### Real-world example: Microsoft Agent Framework

In agentic ai systems, teams use microsoft agent framework to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Build an agent with Microsoft Agent Framework that uses two tools over your API, and log every step it takes.

## Common mistakes

- Instructions so vague the agent wanders
- No logs, so failures cannot be explained

## Check your understanding

1. What does an agent need besides a model?
2. Why log every step?

## Learn more from official sources

- [Microsoft Agent Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/)
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)

## Explore further

**Words to search for:** microsoft agent framework, agentic ai systems, microsoft agent framework best practices, microsoft agent framework design patterns, microsoft agent framework trade-offs, microsoft agent framework implementation checklist.

**Further reading:**

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)

Next: the module lab, [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/microsoft-agent-framework>
