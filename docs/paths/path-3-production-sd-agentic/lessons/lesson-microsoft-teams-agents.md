---
contentType: lesson
lessonId: lesson-microsoft-teams-agents
pathId: path-3
moduleId: module-agents-and-apps-on-platforms
title: Microsoft Teams agents
objectives:
  - 'Bots, message extensions and tabs'
  - Authentication with Entra ID single sign-on
  - Packaging and admin approval
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Microsoft Teams agents

Module: [Agents & apps on platforms](../modules/module-agents-and-apps-on-platforms.md)

_Where this fits: This module begins with microsoft teams agents, setting the foundation for everything that follows in agents & apps on platforms. Focus on understanding the reasoning first, then map each idea to your project work._

Microsoft Teams is where many organisations work. Teams agents and apps bring your features into chats, channels and meetings.

## Key concepts

- Bots, message extensions and tabs
- Authentication with Entra ID single sign-on
- Packaging and admin approval

## Diagram

**Microsoft Teams Agents.** Visual map for Microsoft Teams Agents: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nMicrosoft Teams Agents]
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

### Real-world example: Microsoft Teams agents

In agents & apps on platforms, teams use microsoft teams agents to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Package your agent as a Teams app, sign users in with single sign-on and test it in a developer tenant.

## Common mistakes

- Asking for more permissions than the app needs
- Ignoring how admins approve apps

## Check your understanding

1. What is a message extension?
2. Why use single sign-on in Teams?

## Learn more from official sources

- [Microsoft Teams platform (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/platform/)
- [Model Context Protocol](https://modelcontextprotocol.io/)

## Explore further

**Words to search for:** microsoft teams agents, agents & apps on platforms, microsoft teams agents best practices, microsoft teams agents design patterns, microsoft teams agents trade-offs, microsoft teams agents implementation checklist.

**Further reading:**

- [Microsoft Entra ID documentation](https://learn.microsoft.com/en-us/entra/identity/)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)

Next: the module lab, [Publish an agent](../exercises/exercise-agents-and-apps-on-platforms.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/microsoft-teams-agents>
