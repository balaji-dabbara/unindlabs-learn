---
contentType: lesson
lessonId: lesson-github-actions-basics
pathId: path-2
moduleId: module-continuous-integration
title: GitHub Actions basics
objectives:
  - 'Workflows, jobs, steps and runners'
  - Triggers such as `push` and `pull_request`
  - Using marketplace actions and pinning versions
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: GitHub Actions basics

Module: [Continuous integration](../modules/module-continuous-integration.md)

_Where this fits: This module begins with github actions basics, setting the foundation for everything that follows in continuous integration. Focus on understanding the reasoning first, then map each idea to your project work._

GitHub Actions runs automated workflows when things happen in your repository, such as a push or a pull request. It is the foundation of CI.

## Key concepts

- Workflows, jobs, steps and runners
- Triggers such as `push` and `pull_request`
- Using marketplace actions and pinning versions

## Diagram

**Github Actions Basics.** Workflows, jobs, steps and runners; Triggers such as `push` and `pull_request`

```mermaid
flowchart LR
event[push or pull_request event] --> runner[GitHub-hosted runner]
runner --> checkout[Checkout repository]
checkout --> setup[Set up SDK and dependencies]
setup --> jobs{Jobs}
jobs --> build[Build]
jobs --> test[Run tests]
jobs --> scan[Optional security checks]
build --> status[Check result]
test --> status
scan --> status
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

### Separating build and test jobs in CI

A GitHub Actions workflow restores the .NET solution, builds it, and runs xUnit on pull requests. A failed test produces a required status check that blocks merge; test results are published so reviewers can see which behaviour failed without rerunning the job locally.

## Try it

Write a workflow that restores, builds and tests your solution on every push. Break the build on purpose and read the logs.

## Common mistakes

- Copying workflows you do not understand
- Using unpinned third-party actions

## Check your understanding

1. What is the difference between a job and a step?
2. Why pin action versions?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Git documentation](https://git-scm.com/doc)

## Explore further

**Words to search for:** github actions basics, continuous integration, github actions basics best practices, github actions basics design patterns, github actions basics trade-offs, github actions basics implementation checklist.

**Further reading:**

- [Model Context Protocol](https://modelcontextprotocol.io/)
- [xUnit documentation](https://xunit.net/docs/getting-started/v2/getting-started)
- [Azure OpenAI Service docs](https://learn.microsoft.com/en-us/azure/ai-services/openai/)

Next: the module lab, [CI pipeline](../exercises/exercise-continuous-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/github-actions-basics>
