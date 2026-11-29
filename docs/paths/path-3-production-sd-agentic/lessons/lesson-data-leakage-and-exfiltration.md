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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Data leakage & exfiltration

Module: [AI security](../modules/module-ai-security.md)

Agents can leak data through their answers, tool calls or links they generate. Preventing exfiltration means controlling every way data can leave.

## Key concepts

- Leaks through responses, tool calls, URLs and images
- Keeping secrets out of the context entirely
- Output filtering and logging for detection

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

Next: the module lab, [Red-team your agent](../exercises/exercise-ai-security.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/data-leakage-and-exfiltration>
