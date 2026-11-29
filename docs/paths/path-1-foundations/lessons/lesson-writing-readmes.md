---
contentType: lesson
lessonId: lesson-writing-readmes
pathId: path-1
moduleId: module-professional-engineering
title: Writing READMEs
objectives:
  - What it is and why it exists
  - 'How to install, run and test it, step by step'
  - How to contribute and where to get help
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Writing READMEs

Module: [Professional engineering](../modules/module-professional-engineering.md)

_Where this fits: Reviews help teammates understand a change. A README helps a newcomer understand the whole project, which is the first step in professional documentation._

A README is the front door of a project. A good one lets a newcomer understand, run and contribute to it without asking you.

## Key concepts

- What it is and why it exists
- How to install, run and test it, step by step
- How to contribute and where to get help

## Diagram

**What a README answers.** A good README answers a newcomer’s questions in order, so they can run and contribute without asking you.

```mermaid
flowchart TB
  readme["README.md"]
  what["What is it<br/>and why?"]
  install["How do I install it?"]
  run["How do I run it?"]
  test["How do I test it?"]
  contribute["How do I contribute?"]
  readme --> what --> install --> run --> test --> contribute
  class readme service
  class what,install,run,test,contribute client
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

### A README skeleton

Start with these sections.

```markdown
# Task Tracker

A simple API and web app for a study group's tasks.

## Run it
```bash
dotnet run --project src/TaskTracker.Api
```

## Test it
```bash
dotnet test
```

## Contributing
Open an issue first, then a pull request from a branch.
```

**Try it yourself:**

1. Save it as a `.md` file in your repository, such as `README.md`.
2. Preview it in VS Code with Ctrl+Shift+V (Cmd+Shift+V on macOS), or view it on GitHub.

## Try it

Rewrite your project README, then ask a classmate to set it up using only the README and fix anything that confused them.

## Common mistakes

- Skipping steps you did once and forgot
- Out-of-date commands

## Check your understanding

1. What sections should a README have?
2. How do you know a README works?

## Learn more from official sources

- [About READMEs (GitHub Docs)](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)

## Explore further

**Sections of a useful README**

| Section | Answers |
| --- | --- |
| What it is | What does this project do, and for whom? |
| Quick start | How do I run it in five minutes? |
| Configuration | What settings or secrets does it need? |
| Testing | How do I run the tests? |
| Contributing | How do I propose a change? |

**Words to search for:** README, Markdown, quick start, badges, CONTRIBUTING.md, LICENSE, docs as code.

**Further reading:**

- [Basic writing and formatting syntax (GitHub Docs)](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
- [Make a README](https://www.makeareadme.com/)
- [Choose an open source license](https://choosealicense.com/)

Next: the module lab, [Make your project professional](../exercises/exercise-professional-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/writing-readmes>
