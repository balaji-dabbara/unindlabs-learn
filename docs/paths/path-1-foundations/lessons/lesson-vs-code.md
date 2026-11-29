---
contentType: lesson
lessonId: lesson-vs-code
pathId: path-1
moduleId: module-developer-setup
title: VS Code
objectives:
  - 'Opening a project folder, not single files'
  - 'IntelliSense, the integrated terminal and the Problems panel'
  - 'Extensions, such as the C# Dev Kit'
estimatedEffort: about 30 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: VS Code

Module: [Developer setup](../modules/module-developer-setup.md)

_Where this fits: With the terminal you can drive tools by typing. VS Code gives you an editor built around your project, with a terminal inside it._

VS Code is a free code editor used by millions of developers. Learning its main features makes you faster from the first day.

## Key concepts

- Opening a project folder, not single files
- IntelliSense, the integrated terminal and the Problems panel
- Extensions, such as the C# Dev Kit

## Diagram

**Your workspace in VS Code.** VS Code brings the editor, the terminal, problems and source control together around one project folder.

```mermaid
flowchart LR
  folder["Project folder<br/>opened in VS Code"]
  editor["Editor<br/>IntelliSense"]
  terminal["Integrated terminal<br/>dotnet run"]
  problems["Problems panel<br/>errors and warnings"]
  git["Source control<br/>commits"]
  folder --> editor
  folder --> terminal
  folder --> problems
  folder --> git
  class folder service
  class editor,terminal,problems,git client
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

### Open a project from the terminal

Opening the folder, not a single file, lets VS Code understand the whole project.

```bash
cd my-first-app
code .
```

**Try it yourself:**

1. Open a terminal: PowerShell on Windows, Terminal on macOS.
2. Run the commands one line at a time and read the output of each.

### Used by professionals

VS Code is used widely across companies of every size, and the same editor works on Windows, macOS and Linux and in the browser through GitHub Codespaces.

## Try it

Open a project folder in VS Code, install the C# extension, use the integrated terminal to run the project and find a deliberate error in the Problems panel.

## Common mistakes

- Opening a single file, so IntelliSense does not work
- Installing many extensions you do not need

## Check your understanding

1. Why open a folder rather than a file?
2. Where does VS Code show compiler errors?

## Learn more from official sources

- [VS Code documentation](https://code.visualstudio.com/docs)

## Explore further

**Editors and IDEs developers use**

| Tool | Best for | Cost |
| --- | --- | --- |
| VS Code | Any language, with extensions | Free |
| Visual Studio | Large .NET and C++ projects on Windows | Free Community edition |
| JetBrains Rider, IntelliJ IDEA, PyCharm | C#, Java and Python with deep tooling | Free for some uses |
| Cursor | VS Code-based editor with built-in AI | Free tier |

**Words to search for:** IDE vs code editor, IntelliSense, command palette, extension, workspace, debugger, keyboard shortcuts, Dev Containers.

**Further reading:**

- [VS Code user interface tour](https://code.visualstudio.com/docs/editing/getting-started/userinterface)
- [C# in VS Code](https://code.visualstudio.com/docs/languages/csharp)
- [Python in VS Code](https://code.visualstudio.com/docs/languages/python)
- [VS Code keyboard shortcuts](https://code.visualstudio.com/docs/configure/keybindings)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/vs-code>
