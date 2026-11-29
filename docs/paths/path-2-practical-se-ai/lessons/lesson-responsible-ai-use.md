---
contentType: lesson
lessonId: lesson-responsible-ai-use
pathId: path-2
moduleId: module-ai-assisted-development
title: Responsible AI use
objectives:
  - Keeping secrets and personal data out of prompts
  - Licence and attribution risks in generated code
  - Being transparent about AI use in your work
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Responsible AI use

Module: [AI-assisted development](../modules/module-ai-assisted-development.md)

_Where this fits: After reviewing ai-generated code, this lesson moves to responsible ai use so you can apply the previous concept with more depth and better engineering judgment._

Responsible AI use protects users, clients and your team. It covers privacy, licensing, honesty and accountability for what you ship.

## Key concepts

- Keeping secrets and personal data out of prompts
- Licence and attribution risks in generated code
- Being transparent about AI use in your work

## Diagram

**Responsible AI Use.** Keeping secrets and personal data out of prompts; Licence and attribution risks in generated code

```mermaid
flowchart TD
prompt[Prompt content] --> dataCheck{Contains personal data or secrets?}
dataCheck -->|yes| remove[Remove or anonymise; do not disclose]
dataCheck -->|no| use[Use approved assistant]
use --> output[Generated output]
output --> verify[Verify claims and test code]
output --> licence[Check provenance and licence risk]
verify --> disclose[Record meaningful AI assistance]
licence --> disclose
remove --> safePrompt[Minimised prompt]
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

### Choosing what can be shared with an assistant

A team permits prompts containing synthetic event data but prohibits production attendee records, access tokens and private client code unless the approved service terms allow it. Contributors review generated code, check licences where relevant, and disclose material AI assistance in the pull request.

## Try it

Write an AI usage policy for your team project: approved tools, data you must never share, how output is reviewed and how use is disclosed.

## Common mistakes

- Pasting client code or data into unapproved tools
- Shipping AI output nobody on the team understands

## Check your understanding

1. What data should never go into a prompt?
2. Who is accountable for AI-generated code you merge?

## Learn more from official sources

- [Azure AI Content Safety (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/)
- [Model Context Protocol](https://modelcontextprotocol.io/)

## Explore further

**Words to search for:** responsible ai use, ai-assisted development, responsible ai use best practices, responsible ai use design patterns, responsible ai use trade-offs, responsible ai use implementation checklist.

**Further reading:**

- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

Next: the module lab, [Pair with an assistant](../exercises/exercise-ai-assisted-development.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/responsible-ai-use>
