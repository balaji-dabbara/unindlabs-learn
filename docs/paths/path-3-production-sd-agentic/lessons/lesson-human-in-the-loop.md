---
contentType: lesson
lessonId: lesson-human-in-the-loop
pathId: path-3
moduleId: module-agentic-ai-systems
title: Human-in-the-loop
objectives:
  - Approval before actions that change data or cost money
  - Showing the agent’s reasoning and proposed action clearly
  - Escalating when confidence is low
estimatedEffort: about 50 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Human-in-the-loop

Module: [Agentic AI systems](../modules/module-agentic-ai-systems.md)

_Where this fits: After multi-agent workflows, this lesson moves to human-in-the-loop so you can apply the previous concept with more depth and better engineering judgment._

Human-in-the-loop design puts people in charge of decisions that matter. Approvals and review points make agents safe to use for real work.

## Key concepts

- Approval before actions that change data or cost money
- Showing the agent’s reasoning and proposed action clearly
- Escalating when confidence is low

## Diagram

**Approval before an agent acts.** Read actions run straight away. Any action that changes data or costs money waits for a person to approve it, with the agent's reason shown.

```mermaid
flowchart LR
  agent{{"Agent proposes<br/>refund £ amount"}}
  policy["Policy check<br/>read or write?"]
  read[("Read tool<br/>runs now")]
  approval(["Human approval<br/>with reason"])
  write[("Write tool<br/>runs after approval")]
  agent --> policy
  policy -->|"read"| read
  policy -->|"write"| approval
  approval -->|"approved"| write
  approval -.->|"rejected"| agent
  class agent agent
  class policy service
  class read,write data
  class approval user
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

### Real-world example: Human-in-the-loop

In agentic ai systems, teams use human-in-the-loop to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Add an approval step before every write action your agent takes, showing the proposed action and its reason, and test approve and reject paths.

## Common mistakes

- Approval screens that people click through without reading
- Agents that act first and ask later

## Check your understanding

1. Which actions should always need approval?
2. How do you make approvals meaningful?

## Learn more from official sources

- [Microsoft Agent Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

## Explore further

**Words to search for:** human-in-the-loop, agentic ai systems, human-in-the-loop best practices, human-in-the-loop design patterns, human-in-the-loop trade-offs, human-in-the-loop implementation checklist.

**Further reading:**

- [Architecture Decision Records](https://adr.github.io/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/human-in-the-loop>
