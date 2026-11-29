---
contentType: lesson
lessonId: lesson-red-teaming-agents
pathId: path-3
moduleId: module-ai-security
title: Red-teaming agents
objectives:
  - Building an attack library
  - Automating attacks as part of evaluations
  - Tracking results across versions
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Red-teaming agents

Module: [AI security](../modules/module-ai-security.md)

Red-teaming means attacking your own system the way an adversary would. Doing it repeatedly, with automated tests, keeps agents safe as they change.

## Key concepts

- Building an attack library
- Automating attacks as part of evaluations
- Tracking results across versions

## Try it

Turn your attacks into an automated test suite that runs with your evaluations in CI, and fail the build if any attack succeeds.

## Common mistakes

- Red-teaming once and never again
- Only testing attacks you already defended against

## Check your understanding

1. Why automate red-team attacks?
2. What should happen when an attack succeeds in CI?

## Learn more from official sources

- [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/)
- [Azure AI Foundry documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/)

Next: the module lab, [Red-team your agent](../exercises/exercise-ai-security.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/red-teaming-agents>
