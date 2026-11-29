---
contentType: lesson
lessonId: lesson-a-first-look-at-chatgpt-claude-and-teams-apps
pathId: path-2
moduleId: module-introduction-to-platforms
title: 'A first look at ChatGPT, Claude & Teams apps'
objectives:
  - 'Apps and connectors for ChatGPT and Claude, often built on MCP'
  - 'Teams apps, bots and message extensions'
  - Platform review and permission models
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: A first look at ChatGPT, Claude & Teams apps

Module: [Introduction to platforms](../modules/module-introduction-to-platforms.md)

_Where this fits: After track c: browser & vs code extensions, this lesson moves to a first look at chatgpt, claude & teams apps so you can apply the previous concept with more depth and better engineering judgment._

AI chat platforms and Microsoft Teams let you put your features where people already work. This lesson surveys how those apps are built.

## Key concepts

- Apps and connectors for ChatGPT and Claude, often built on MCP
- Teams apps, bots and message extensions
- Platform review and permission models

## Diagram

**A First Look At Chatgpt Claude And Teams Apps.** Visual map for A First Look At Chatgpt Claude And Teams Apps: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nA First Look At Chatgpt Claude And Teams Apps]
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

### Real-world example: A first look at ChatGPT, Claude & Teams apps

In introduction to platforms, teams use a first look at chatgpt, claude & teams apps to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Compare how you would expose your events API in ChatGPT, Claude and Teams. Write one paragraph per platform on the approach and its limits.

## Common mistakes

- Assuming every platform works the same way
- Ignoring each platform’s review rules

## Check your understanding

1. How does MCP relate to chat-platform connectors?
2. What is a Teams message extension?

## Learn more from official sources

- [Apps SDK (OpenAI)](https://developers.openai.com/apps-sdk)
- [Microsoft Teams platform (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/platform/)

## Explore further

**Words to search for:** a first look at chatgpt, claude & teams apps, introduction to platforms, a first look at chatgpt, claude & teams apps best practices, a first look at chatgpt, claude & teams apps design patterns, a first look at chatgpt, claude & teams apps trade-offs, a first look at chatgpt, claude & teams apps implementation checklist.

**Further reading:**

- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)
- [Cloud Native Computing Foundation](https://www.cncf.io/)
- [Microsoft Learn](https://learn.microsoft.com/)

Next: the module lab, [First build on your track](../exercises/exercise-introduction-to-platforms.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/a-first-look-at-chatgpt-claude-and-teams-apps>
