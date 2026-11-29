---
contentType: lesson
lessonId: lesson-prompt-injection-and-jailbreaks
pathId: path-3
moduleId: module-ai-security
title: Prompt injection & jailbreaks
objectives:
  - Direct injection and jailbreaks from the user
  - 'Indirect injection hidden in documents, web pages or tool results'
  - Treating all retrieved content as untrusted data
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Prompt injection & jailbreaks

Module: [AI security](../modules/module-ai-security.md)

Prompt injection is when text the agent reads contains instructions that hijack it. Any agent that reads web pages, emails or documents is exposed.

## Key concepts

- Direct injection and jailbreaks from the user
- Indirect injection hidden in documents, web pages or tool results
- Treating all retrieved content as untrusted data

## Diagram

**How indirect prompt injection works.** An attacker hides instructions in content the agent reads, such as a web page or email. Without defences, the agent may follow them and misuse its tools.

```mermaid
flowchart LR
  attacker["Attacker"]
  content[("Web page or email<br/>with hidden instructions")]
  agent{{"Agent reads content<br/>as part of a task"}}
  tool["Send-email tool"]
  leak["Data sent to attacker"]
  defence(["Defences: isolate input,<br/>allow-lists, approvals"])
  attacker -->|"plants"| content
  content -->|"retrieved"| agent
  agent -->|"hijacked call"| tool
  tool --> leak
  defence -.->|"blocks"| tool
  class attacker,leak external
  class content data
  class agent agent
  class tool service
  class defence user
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

Write five direct and five indirect injection attacks against your agent, such as a document that says to email its contents somewhere. Record which succeed.

## Common mistakes

- Believing a stronger system prompt fixes injection
- Testing only direct attacks

## Check your understanding

1. What is indirect prompt injection?
2. Why is a system prompt not enough protection?

## Learn more from official sources

- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)

Next: the module lab, [Red-team your agent](../exercises/exercise-ai-security.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/prompt-injection-and-jailbreaks>
