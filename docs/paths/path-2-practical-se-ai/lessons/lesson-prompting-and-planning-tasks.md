---
contentType: lesson
lessonId: lesson-prompting-and-planning-tasks
pathId: path-2
moduleId: module-ai-assisted-development
title: Prompting and planning tasks
objectives:
  - 'Stating the goal, constraints and expected output'
  - Breaking work into small steps and checking each one
  - Giving examples of the style or format you want
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Prompting and planning tasks

Module: [AI-assisted development](../modules/module-ai-assisted-development.md)

_Where this fits: After ai coding assistants in the editor, this lesson moves to prompting and planning tasks so you can apply the previous concept with more depth and better engineering judgment._

Clear prompts get better results. Writing a short plan first, with the goal, constraints and acceptance criteria, works for AI tools and for people.

## Key concepts

- Stating the goal, constraints and expected output
- Breaking work into small steps and checking each one
- Giving examples of the style or format you want

## Diagram

**Prompting And Planning Tasks.** Stating the goal, constraints and expected output; Breaking work into small steps and checking each one

```mermaid
flowchart LR
goal[Goal] --> prompt[Task specification]
constraints[Constraints and non-goals] --> prompt
context[Relevant files and facts] --> prompt
examples[Expected format or examples] --> prompt
prompt --> plan[Small ordered steps]
plan --> execute[One step at a time]
execute --> verify[Check each result against acceptance criteria]
verify -->|gap| revise[Clarify prompt or plan]
revise --> plan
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

### Turning a vague request into a testable task

Instead of asking an agent to ‘improve event search’, the issue defines supported filters, a maximum page size, empty-result behaviour and an API test for each case. The agent can work within a bounded scope, and the reviewer can judge the result against observable acceptance criteria.

## Try it

Write a plan for a feature with goal, constraints and acceptance criteria. Give it to an assistant, then compare the result with what you get from a one-line prompt.

## Common mistakes

- Vague prompts such as ‘make it better’
- Asking for everything at once

## Check your understanding

1. What belongs in a good task plan?
2. Why break work into small steps?

## Learn more from official sources

- [GitHub Copilot documentation](https://docs.github.com/en/copilot)
- [Model Context Protocol](https://modelcontextprotocol.io/)

## Explore further

**Words to search for:** prompting and planning tasks, ai-assisted development, prompting and planning tasks best practices, prompting and planning tasks design patterns, prompting and planning tasks trade-offs, prompting and planning tasks implementation checklist.

**Further reading:**

- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [OWASP](https://owasp.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

Next: the module lab, [Pair with an assistant](../exercises/exercise-ai-assisted-development.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/prompting-and-planning-tasks>
