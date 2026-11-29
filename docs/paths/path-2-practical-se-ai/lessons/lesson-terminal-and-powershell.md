---
contentType: lesson
lessonId: lesson-terminal-and-powershell
pathId: path-2
moduleId: module-developer-tooling
title: Terminal & PowerShell
objectives:
  - 'Commands, pipelines and objects in PowerShell'
  - Writing scripts with parameters and error checks
  - Exit codes and why scripts must fail loudly
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Terminal & PowerShell

Module: [Developer tooling](../modules/module-developer-tooling.md)

_Where this fits: This module begins with terminal & powershell, setting the foundation for everything that follows in developer tooling. Focus on understanding the reasoning first, then map each idea to your project work._

PowerShell is a powerful shell and scripting language. Scripting repetitive tasks makes setup and builds repeatable for the whole team.

## Key concepts

- Commands, pipelines and objects in PowerShell
- Writing scripts with parameters and error checks
- Exit codes and why scripts must fail loudly

## Diagram

**Terminal And Powershell.** Commands, pipelines and objects in PowerShell; Writing scripts with parameters and error checks

```mermaid
flowchart LR
command[Get-ChildItem] -->|objects| pipeline[PowerShell pipeline]
pipeline --> filter[Where-Object]
filter --> select[Select-Object]
select --> output[Structured result]
script[Param and validation] --> pipeline
pipeline --> exitCode{Success?}
exitCode -->|yes| zero[Exit 0]
exitCode -->|no| nonzero[Write error and exit non-zero]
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

### Failing a setup check clearly

A PowerShell readiness script checks `dotnet`, `node` and `git`, prints the missing tool, and exits non-zero if a required version is absent. A CI workflow can then stop immediately instead of running later steps with an incomplete environment.

## Try it

Write a PowerShell script that checks the .NET SDK, Git and Node versions, prints a clear pass or fail for each and exits with a non-zero code if anything is missing.

## Common mistakes

- Scripts that keep going after an error
- Hard-coded paths that only work on your machine

## Check your understanding

1. Why should a script return a non-zero exit code on failure?
2. How does a PowerShell pipeline differ from a text pipeline?

## Learn more from official sources

- [PowerShell documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**Words to search for:** terminal & powershell, developer tooling, terminal & powershell best practices, terminal & powershell design patterns, terminal & powershell trade-offs, terminal & powershell implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [OpenAI API documentation](https://platform.openai.com/docs/overview)
- [SRE Book](https://sre.google/sre-book/table-of-contents/)

Next: the module lab, [Script your setup](../exercises/exercise-developer-tooling.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/terminal-and-powershell>
