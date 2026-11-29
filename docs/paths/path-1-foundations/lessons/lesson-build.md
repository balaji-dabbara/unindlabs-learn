---
contentType: lesson
lessonId: lesson-build
pathId: path-1
moduleId: module-software-engineering-workflow
title: Build
objectives:
  - 'Write a little, run it, commit it'
  - Compiling turns source code into a program
  - Version control keeps every step so you can go back
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Build

Module: [Software engineering workflow](../modules/module-software-engineering-workflow.md)

_Where this fits: With a plan and clear acceptance criteria, it is time to build. This lesson shows how professionals build in small, safe steps._

Building is writing the code and turning it into something that runs. Professionals build in small steps, saving each step in version control.

## Key concepts

- Write a little, run it, commit it
- Compiling turns source code into a program
- Version control keeps every step so you can go back

## Diagram

**Building in small steps.** Professionals write a little, run it and commit it, over and over, so every step is saved and working.

```mermaid
flowchart LR
  write["Write a little code"]
  run["Build and run"]
  works{"Does it work?"}
  fix["Fix it"]
  commit["Commit"]
  write --> run --> works
  works -->|"no"| fix --> run
  works -->|"yes"| commit --> write
  class write,fix client
  class run service
  class commit data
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

### Small commits, one step at a time

Professionals save working steps often. A history like this is easy to review and to undo.

```bash
git commit -m "Print welcome message"
git commit -m "Read the student name from input"
git commit -m "Reject empty names with a clear message"
```

**Try it yourself:**

1. Open a terminal: PowerShell on Windows, Terminal on macOS.
2. Run the commands one line at a time and read the output of each.

## Try it

Build a tiny console app in three commits: first print a message, then read input, then validate it.

## Common mistakes

- Writing hundreds of lines before running anything
- Not committing until the very end

## Check your understanding

1. Why build in small steps?
2. What does compiling do?

## Learn more from official sources

- [What is DevOps? (Microsoft Learn)](https://learn.microsoft.com/en-us/devops/what-is-devops)

## Explore further

**Build tools and package managers by language**

| Language | Build tool | Package manager | Project file |
| --- | --- | --- | --- |
| C# | `dotnet build` | NuGet | `.csproj` |
| Java | Maven or Gradle | Maven Central | `pom.xml` or `build.gradle` |
| Python | No build step for scripts | pip (PyPI) | `pyproject.toml` or `requirements.txt` |
| JavaScript | npm scripts, Vite | npm | `package.json` |

**Words to search for:** build, compile, dependency, package manager, NuGet, pip, npm, reproducible build.

**Further reading:**

- [An introduction to NuGet (Microsoft Learn)](https://learn.microsoft.com/en-us/nuget/what-is-nuget)
- [Installing packages with pip (Python Packaging User Guide)](https://packaging.python.org/en/latest/tutorials/installing-packages/)
- [About npm (npm Docs)](https://docs.npmjs.com/about-npm/)
- [Maven in 5 minutes](https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html)

Next: the module lab, [Trace the lifecycle of a feature](../exercises/exercise-software-engineering-workflow.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/build>
