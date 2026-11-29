---
contentType: lesson
lessonId: lesson-net-sdk
pathId: path-1
moduleId: module-developer-setup
title: .NET SDK
objectives:
  - Installing the SDK and checking it with `dotnet --version`
  - Creating projects with `dotnet new` templates
  - Building and running with `dotnet build` and `dotnet run`
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: .NET SDK

Module: [Developer setup](../modules/module-developer-setup.md)

_Where this fits: Your editor is ready, but it needs a toolkit to turn C# into running programs. That toolkit is the .NET SDK, and you will use it in almost every lesson from now on._

The .NET SDK is the toolkit that creates, builds, runs and tests C# programs. Every C# project you build in this path uses it.

## Key concepts

- Installing the SDK and checking it with `dotnet --version`
- Creating projects with `dotnet new` templates
- Building and running with `dotnet build` and `dotnet run`

## Diagram

**What the .NET SDK does.** The dotnet command creates a project from a template, builds it into a program and runs it.

```mermaid
flowchart LR
  new["dotnet new console"]
  project["Project files<br/>Program.cs, .csproj"]
  build["dotnet build"]
  output[("Compiled program<br/>bin/")]
  run["dotnet run"]
  result(["Output in the terminal"])
  new --> project --> build --> output --> run --> result
  class new,build,run service
  class project client
  class output data
  class result user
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

### Create, build and run

The `dotnet` command does everything from creating a project to running it.

```bash
dotnet --version
dotnet new console -o HelloApp
cd HelloApp
dotnet run
```

**Try it yourself:**

1. Open a terminal: PowerShell on Windows, Terminal on macOS.
2. Run the commands one line at a time and read the output of each.

## Try it

Install the .NET SDK, list the available templates with `dotnet new list` and create, build and run a console app.

## Common mistakes

- Installing only the runtime, which cannot build code
- Running commands outside the project folder

## Check your understanding

1. What does `dotnet new` do?
2. What is the difference between `dotnet build` and `dotnet run`?

## Learn more from official sources

- [Install .NET on Windows (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/install/windows)
- [dotnet command-line tools (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/tools/)

## Explore further

**The `dotnet` commands you will use most**

| Command | What it does |
| --- | --- |
| `dotnet new console -o App` | Create a new project from a template |
| `dotnet build` | Compile the project and report errors |
| `dotnet run` | Build, then run the project |
| `dotnet test` | Run the tests in a test project |
| `dotnet add package <name>` | Add a NuGet package |

**Words to search for:** SDK vs runtime, long-term support (LTS), target framework, NuGet package, project template, `.csproj` file, CLR (common language runtime).

**Further reading:**

- [.NET support policy and releases](https://dotnet.microsoft.com/en-us/platform/support/policy/dotnet-core)
- [dotnet new templates (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-new)
- [NuGet Gallery](https://www.nuget.org/)
- [What is .NET? (dotnet.microsoft.com)](https://dotnet.microsoft.com/en-us/learn/dotnet/what-is-dotnet)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/net-sdk>
