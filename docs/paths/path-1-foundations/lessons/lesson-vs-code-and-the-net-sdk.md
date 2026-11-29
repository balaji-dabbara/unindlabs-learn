---
contentType: lesson
lessonId: lesson-vs-code-and-the-net-sdk
pathId: path-1
moduleId: module-developer-setup-and-git
title: VS Code and the .NET SDK
objectives:
  - Installing the .NET SDK and checking it with `dotnet --version`
  - Creating and running a project with `dotnet new console` and `dotnet run`
  - 'Using VS Code features: the C# extension, IntelliSense, the integrated terminal and the Problems panel'
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: VS Code and the .NET SDK

Module: [Developer setup & Git](../modules/module-developer-setup-and-git.md)

VS Code is the editor and the .NET SDK is the toolkit that builds and runs C# programs. Together they give you a fast loop: write code, run it, see the result, fix it.

## Key concepts

- Installing the .NET SDK and checking it with `dotnet --version`
- Creating and running a project with `dotnet new console` and `dotnet run`
- Using VS Code features: the C# extension, IntelliSense, the integrated terminal and the Problems panel

## Try it

Create a console project, change it to print your name and today’s date, run it from the VS Code terminal, then introduce a deliberate typo and read the error in the Problems panel before fixing it.

## Common mistakes

- Opening a single file instead of the project folder, so IntelliSense and debugging do not work
- Ignoring compiler warnings: they often point at real bugs

## Check your understanding

1. What does `dotnet run` do before it runs your program?
2. Where in VS Code do you see compiler errors and warnings?

## Learn more from official sources

- [Tour of C# (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/)
- [VS Code documentation](https://code.visualstudio.com/docs)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup-and-git.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/vs-code-and-the-net-sdk>
