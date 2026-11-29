---
contentType: lesson
lessonId: lesson-responsible-ai-usage
pathId: path-1
moduleId: module-learning-with-ai
title: Responsible AI usage
objectives:
  - Disclose AI use in your notes and pull requests
  - 'Never paste secrets, passwords or personal data into AI tools'
  - You are responsible for every line you submit
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Responsible AI usage

Module: [Learning with AI](../modules/module-learning-with-ai.md)

_Where this fits: You can now prompt and verify. The last part of using AI is doing it responsibly: protecting data, being honest and owning what you submit._

Responsible AI use means being honest about when you used it, protecting private data and owning the result.

## Key concepts

- Disclose AI use in your notes and pull requests
- Never paste secrets, passwords or personal data into AI tools
- You are responsible for every line you submit

## Diagram

**Rules for responsible AI use.** Decide what can go into a prompt, disclose your AI use and stay responsible for everything you submit.

```mermaid
flowchart LR
  input["What you want<br/>to share"]
  safe{"Secrets or<br/>personal data?"}
  stop["Do not share"]
  ai{{"AI assistant"}}
  disclose["Disclose AI use<br/>in your notes"]
  own["You own and can<br/>explain the result"]
  input --> safe
  safe -->|"yes"| stop
  safe -->|"no"| ai --> disclose --> own
  class input client
  class stop external
  class ai agent
  class disclose service
  class own data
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

### Leaked company code

Several companies have restricted public AI tools after employees pasted confidential code into them. Many now provide approved AI tools with data protection for work.

### An honest AI note in a pull request

Disclosing AI use is simple and builds trust.

```
AI use: I used GitHub Copilot to suggest the date validation.
I changed it to reject past dates and added two tests for it.
```

## Try it

Write an AI usage note for your repository: which tools you use, what for, what you never share and how you check output.

## Common mistakes

- Submitting AI work you cannot explain
- Sharing personal or client data with public AI tools

## Check your understanding

1. Why disclose AI use?
2. What should never go into an AI prompt?

## Learn more from official sources

- [Azure AI Content Safety (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/)

## Explore further

**Responsible AI principles, as large providers describe them**

| Principle | What it means for you |
| --- | --- |
| Privacy and security | Never paste passwords, keys or other people’s personal data |
| Fairness | Check outputs do not treat groups of people unfairly |
| Transparency | Say when AI helped with your work |
| Accountability | You are responsible for what you submit or ship |

**Words to search for:** responsible AI, bias and fairness, privacy, personal data, academic integrity, transparency, human in the loop.

**Further reading:**

- [Microsoft responsible AI principles](https://www.microsoft.com/en-us/ai/principles-and-approach)
- [Google AI principles](https://ai.google/principles/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)

Next: the module lab, [Learn a concept with AI, then prove it](../exercises/exercise-learning-with-ai.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/responsible-ai-usage>
