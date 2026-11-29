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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Tool permissions & least privilege

Module: [AI security](../modules/module-ai-security.md)

If an agent can be tricked, its permissions decide how much damage it can do. Least privilege is the most effective defence.

## Key concepts

- Giving each tool only the access it needs
- Per-user, short-lived credentials
- Allow-lists for actions and destinations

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

Next: the module lab, [Red-team your agent](../exercises/exercise-ai-security.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/tool-permissions-and-least-privilege>
