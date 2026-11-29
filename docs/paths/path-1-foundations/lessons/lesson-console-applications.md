---
contentType: lesson
lessonId: lesson-console-applications
pathId: path-1
moduleId: module-types-of-applications
title: Console applications
objectives:
  - Input comes from the keyboard or arguments; output is text
  - 'Console apps are great for tools, scripts and automation'
  - You create one in .NET with `dotnet new console`
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Console applications

Module: [Types of applications](../modules/module-types-of-applications.md)

_Where this fits: You now know how the parts of an application fit together. Next we look at the different shapes applications come in, starting with the simplest one, which is also the first you will build._

Console applications run in a terminal and talk to the user with text. They are the simplest kind of program to build, which makes them perfect for learning and for developer tools.

## Key concepts

- Input comes from the keyboard or arguments; output is text
- Console apps are great for tools, scripts and automation
- You create one in .NET with `dotnet new console`

## Diagram

**How a console application works.** A console app reads text from the keyboard, processes it and writes text back to the terminal.

```mermaid
sequenceDiagram
  actor User
  participant Terminal
  participant App as Console app
  User->>Terminal: types dotnet run
  Terminal->>App: starts the program
  App->>Terminal: What is your name?
  User->>Terminal: Asha
  Terminal->>App: Asha
  App->>Terminal: Hello, Asha!
```

## In the real world

_Real products are simplified here to show the idea._

### Tools developers use every day

The `git`, `dotnet` and `npm` commands are console applications. So are many automation scripts that rename files or back up data overnight.

### A console app that asks a question

Console apps read from the keyboard and write text back.

```csharp
Console.Write("What is your name? ");
string? name = Console.ReadLine();
Console.WriteLine($"Hello, {name}!");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Create a console app that asks for your name and favourite subject and prints a personalised message.

## Common mistakes

- Assuming console apps are old-fashioned and not useful
- Not handling empty input

## Check your understanding

1. Where does a console app get its input?
2. Name a professional tool that is a console application.

## Learn more from official sources

- [Tour of C# (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/)

## Explore further

**Console tools you may already use**

| Tool | What it does | Built with |
| --- | --- | --- |
| git | Version control from the terminal | C |
| dotnet | Creates, builds and runs .NET projects | C# |
| pip | Installs Python packages | Python |
| az, aws, gcloud | Manage cloud resources from scripts | Python |

**Words to search for:** command-line interface (CLI), standard input and output, command-line arguments, exit code, script, automation, cron job.

**Further reading:**

- [Tutorial: create a .NET console application (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/tutorials/create-console-app?pivots=vscode)
- [Command line crash course (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line)
- [Command-line apps in Python: argparse tutorial](https://docs.python.org/3/howto/argparse.html)

Next: the module lab, [Classify real software](../exercises/exercise-types-of-applications.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/console-applications>
