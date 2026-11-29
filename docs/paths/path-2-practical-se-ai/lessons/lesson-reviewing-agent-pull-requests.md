---
contentType: lesson
lessonId: lesson-reviewing-agent-pull-requests
pathId: path-2
moduleId: module-coding-agents
title: Reviewing agent pull requests
objectives:
  - 'Reviewing the diff, the tests and the commands the agent ran'
  - Checking for scope creep and unrelated changes
  - Requesting changes clearly so the agent can act on them
estimatedEffort: about 20 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Reviewing agent pull requests

Module: [Coding agents](../modules/module-coding-agents.md)

_Where this fits: After agent instruction files & context, this lesson moves to reviewing agent pull requests so you can apply the previous concept with more depth and better engineering judgment._

Agent pull requests need the same review as any other. Because agents change many files quickly, a structured review matters even more.

## Key concepts

- Reviewing the diff, the tests and the commands the agent ran
- Checking for scope creep and unrelated changes
- Requesting changes clearly so the agent can act on them

## Diagram

**Reviewing Agent Pull Requests.** Reviewing the diff, the tests and the commands the agent ran; Checking for scope creep and unrelated changes

```mermaid
flowchart TD
agentPR[Agent pull request] --> scope[Check only requested scope]
agentPR --> diff[Review every changed file]
agentPR --> tests[Verify commands and test evidence]
agentPR --> security[Check secrets and unsafe operations]
scope --> decision{Meets ticket?}
diff --> decision
tests --> decision
security --> decision
decision -->|yes| approve[Approve and merge normally]
decision -->|no| feedback[Request precise, actionable changes]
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

### Finding scope creep in an agent pull request

An agent asked to add a search filter also changes authentication middleware and updates unrelated packages. The reviewer checks the whole diff, verifies claimed test commands, requests the unrelated changes be reverted, and accepts only after the focused tests pass.

## Try it

Review an agent pull request with a checklist covering correctness, tests, scope and security. Request at least one change and verify the fix.

## Common mistakes

- Approving because the tests pass
- Missing unrelated files the agent touched

## Check your understanding

1. What should you check beyond passing tests?
2. How do you spot scope creep in a diff?

## Learn more from official sources

- [Reviewing changes in pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

## Explore further

**Words to search for:** reviewing agent pull requests, coding agents, reviewing agent pull requests best practices, reviewing agent pull requests design patterns, reviewing agent pull requests trade-offs, reviewing agent pull requests implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [React documentation](https://react.dev/)

Next: the module lab, [Agent sprint](../exercises/exercise-coding-agents.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/reviewing-agent-pull-requests>
