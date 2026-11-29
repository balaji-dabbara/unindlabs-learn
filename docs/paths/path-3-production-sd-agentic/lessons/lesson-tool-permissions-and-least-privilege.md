---
contentType: lesson
lessonId: lesson-tool-permissions-and-least-privilege
pathId: path-3
moduleId: module-ai-security
title: Tool permissions & least privilege
objectives:
  - Giving each tool only the access it needs
  - 'Per-user, short-lived credentials'
  - Allow-lists for actions and destinations
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Tool permissions & least privilege

Module: [AI security](../modules/module-ai-security.md)

_Where this fits: After prompt injection & jailbreaks, this lesson moves to tool permissions & least privilege so you can apply the previous concept with more depth and better engineering judgment._

If an agent can be tricked, its permissions decide how much damage it can do. Least privilege is the most effective defence.

## Key concepts

- Giving each tool only the access it needs
- Per-user, short-lived credentials
- Allow-lists for actions and destinations

## Diagram

**Tool Permissions And Least Privilege.** Visual map for Tool Permissions And Least Privilege: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nTool Permissions And Least Privilege]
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

### Real-world example: Tool permissions & least privilege

In ai security, teams use tool permissions & least privilege to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Audit every permission your agent has, remove what it does not need and add an allow-list for outbound destinations. Re-run your attacks.

## Common mistakes

- Admin credentials behind a tool
- Unrestricted network access for agents

## Check your understanding

1. Why is least privilege effective against injection?
2. What is an allow-list for?

## Learn more from official sources

- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)
- [Entity Framework Core](https://learn.microsoft.com/en-us/ef/core/)

## Explore further

**Words to search for:** tool permissions & least privilege, ai security, tool permissions & least privilege best practices, tool permissions & least privilege design patterns, tool permissions & least privilege trade-offs, tool permissions & least privilege implementation checklist.

**Further reading:**

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)

Next: the module lab, [Red-team your agent](../exercises/exercise-ai-security.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/tool-permissions-and-least-privilege>
