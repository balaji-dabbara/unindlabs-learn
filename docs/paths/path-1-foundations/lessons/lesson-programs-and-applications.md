---
contentType: lesson
lessonId: lesson-programs-and-applications
pathId: path-1
moduleId: module-how-software-works
title: Programs and applications
objectives:
  - 'A program takes input, processes it and produces output'
  - 'An application combines programs, data and an interface for a user'
  - Most real applications are several programs working together
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Programs and applications

Module: [How software works](../modules/module-how-software-works.md)

_Where this fits: Welcome to Path 1. Before installing anything or writing code, we start with the big picture: what software actually is, beginning with the difference between a program and an application._

A program is a set of instructions a computer follows. An application is one or more programs packaged to solve a problem for people. Knowing the difference helps you see what you are really building.

## Key concepts

- A program takes input, processes it and produces output
- An application combines programs, data and an interface for a user
- Most real applications are several programs working together

## Diagram

**How programs make an application.** An application packages several programs, its data and an interface so that people can solve a problem.

```mermaid
flowchart LR
  user(["Student"])
  app["Food delivery app"]
  ui["Interface program<br/>on the phone"]
  orders["Orders program<br/>on a server"]
  pay["Payments program<br/>on a server"]
  data[("Order data")]
  user --> app
  app --- ui
  app --- orders
  app --- pay
  orders --> data
  class user user
  class app client
  class ui client
  class orders,pay service
  class data data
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

### Uber or Ola

A ride-hailing app feels like one app, but it is several programs: the rider app on your phone, a driver app, a pricing program, a matching program that pairs riders with nearby drivers, and a payments program. Each can be changed and scaled on its own.

### Your first program

The smallest C# program is a single file with one instruction. A real application grows by adding many programs like this, plus data and an interface.

```csharp
Console.WriteLine("Hello from my first program!");
```

**Try it yourself:**

1. In a terminal: `dotnet new console -o TryIt`, then `cd TryIt`.
2. Open the folder in VS Code (`code .`) and replace everything in `Program.cs` with the code above.
3. Run it with `dotnet run` and compare the output with the comments.

## Try it

Pick three applications on your phone. For each, write the problem it solves, who uses it and two separate programs you think it contains.

## Common mistakes

- Thinking an app is one big program
- Confusing the interface you see with the whole application

## Check your understanding

1. What is the difference between a program and an application?
2. Name two programs that might sit behind a messaging app.

## Learn more from official sources

- [Introduction to .NET (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/introduction)

## Explore further

**Program, application and system**

| Term | What it is | Example |
| --- | --- | --- |
| Program | One set of instructions that runs as a process | A script that resizes photos |
| Application | Programs, data and an interface that solve a problem for people | A food-delivery app |
| System | Several applications and services working together | Ordering, payments, delivery tracking and support |

**Words to search for:** source code, compiler, runtime, executable, operating system, process, software architecture, monolith vs microservices.

**Further reading:**

- [Computer program (Wikipedia)](https://en.wikipedia.org/wiki/Computer_program)
- [How the web works (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- [Microservices (Martin Fowler)](https://martinfowler.com/articles/microservices.html)

Next: the module lab, [Map an app you use](../exercises/exercise-how-software-works.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/programs-and-applications>
