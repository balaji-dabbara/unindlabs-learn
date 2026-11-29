---
contentType: lesson
lessonId: lesson-data-leakage-and-exfiltration
pathId: path-3
moduleId: module-ai-security
title: Data leakage & exfiltration
objectives:
  - 'Leaks through responses, tool calls, URLs and images'
  - Keeping secrets out of the context entirely
  - Output filtering and logging for detection
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data leakage & exfiltration

Module: [AI security](../modules/module-ai-security.md)

_Where this fits: After tool permissions & least privilege, this lesson moves to data leakage & exfiltration so you can apply the previous concept with more depth and better engineering judgment._

Agents can leak data through their answers, tool calls or links they generate. Preventing exfiltration means controlling every way data can leave.

## Key concepts

- Leaks through responses, tool calls, URLs and images
- Keeping secrets out of the context entirely
- Output filtering and logging for detection

## Diagram

**Data Leakage And Exfiltration.** Leaks through responses, tool calls, URLs and images; Keeping secrets out of the context entirely

```mermaid
flowchart TD
sources[User prompt, retrieved content, tool result] --> context[Model context]
secret[Credentials and personal data] --> boundary[Keep secret outside context]
context --> output[Generated response]
context --> toolCall[Tool call arguments]
output --> inspect[Output data-loss checks]
toolCall --> inspect
inspect --> decision{Sensitive data or unsafe destination?}
decision -->|yes| redact[Redact or block; audit event]
decision -->|no| release[Return permitted result]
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

### Real-world example: Data leakage & exfiltration

In ai security, teams use data leakage & exfiltration to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Try to make your agent reveal a secret or send data to an outside address, then close every path you found.

## Common mistakes

- Secrets placed in the system prompt
- Allowing the agent to render arbitrary links or images

## Check your understanding

1. Name three ways an agent can leak data.
2. Why keep secrets out of the context?

## Learn more from official sources

- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)
- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)

## Explore further

**Words to search for:** data leakage & exfiltration, ai security, data leakage & exfiltration best practices, data leakage & exfiltration design patterns, data leakage & exfiltration trade-offs, data leakage & exfiltration implementation checklist.

**Further reading:**

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)
- [Azure Kubernetes Service docs](https://learn.microsoft.com/en-us/azure/aks/)

Next: the module lab, [Red-team your agent](../exercises/exercise-ai-security.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/data-leakage-and-exfiltration>
