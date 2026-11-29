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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Human-in-the-loop

Module: [Agentic AI systems](../modules/module-agentic-ai-systems.md)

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

Next: the module lab, [Build a bounded agent](../exercises/exercise-agentic-ai-systems.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/human-in-the-loop>
