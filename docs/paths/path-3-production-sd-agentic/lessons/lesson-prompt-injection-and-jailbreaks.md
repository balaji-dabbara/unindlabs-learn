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
