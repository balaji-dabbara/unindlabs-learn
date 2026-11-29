---
contentType: lesson
lessonId: lesson-terminal-basics
pathId: path-1
moduleId: module-developer-setup
title: Terminal basics
objectives:
  - 'The current directory and moving around with `cd`, `ls` and `pwd`'
  - 'Creating, copying, moving and deleting files and folders'
  - Running programs and reading their output and errors
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Terminal basics

Module: [Developer setup](../modules/module-developer-setup.md)

_Where this fits: You know how software is planned, built, tested, deployed and operated. Now you set up your own tools to do it, starting with the terminal, which almost every other tool is driven from._

The terminal lets you control your computer with typed commands. Developers use it every day to create projects, run code and use Git.

## Key concepts

- The current directory and moving around with `cd`, `ls` and `pwd`
- Creating, copying, moving and deleting files and folders
- Running programs and reading their output and errors

## Diagram

**Moving around in the terminal.** The terminal always has a current folder. Commands such as cd, ls and mkdir move around and change the file system.

```mermaid
flowchart TB
  home["home folder"]
  projects["projects/"]
  workbench["workbench/<br/>you are here: pwd"]
  notes["notes.txt"]
  src["src/"]
  home -->|"cd projects"| projects
  projects -->|"cd workbench"| workbench
  workbench -->|"ls shows"| notes
  workbench -->|"mkdir src"| src
  class home,projects client
  class workbench service
  class notes,src data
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

### Everyday terminal commands

These commands work in PowerShell, macOS and Linux terminals.

```bash
pwd                 # where am I?
ls                  # what is here?
mkdir workbench     # make a folder
cd workbench        # go into it
cd ..               # go back up
```

**Try it yourself:**

1. Open a terminal: PowerShell on Windows, Terminal on macOS.
2. Run the commands one line at a time and read the output of each.

## Try it

Without the mouse, create a folder called `workbench`, add three files, rename one, move one into a subfolder and list the result. Save your commands in `commands.txt`.

## Common mistakes

- Running a command in the wrong folder
- Deleting with wildcards without listing first

## Check your understanding

1. What is the difference between an absolute and a relative path?
2. How do you find out which folder you are in?

## Learn more from official sources

- [PowerShell documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/)

## Explore further

**The same task in PowerShell and Bash (macOS, Linux)**

| Task | PowerShell | Bash or zsh |
| --- | --- | --- |
| Where am I? | `pwd` (or `Get-Location`) | `pwd` |
| List files | `ls` (or `Get-ChildItem`) | `ls -la` |
| Make a folder | `mkdir notes` | `mkdir notes` |
| Delete a file | `Remove-Item old.txt` | `rm old.txt` |
| Show an environment variable | `$env:PATH` | `echo $PATH` |

**Words to search for:** shell, PowerShell, Bash, zsh, working directory, absolute vs relative path, environment variable, PATH.

**Further reading:**

- [Command line crash course (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Command_line)
- [Integrated terminal in VS Code](https://code.visualstudio.com/docs/terminal/basics)
- [The Missing Semester: the shell (MIT)](https://missing.csail.mit.edu/2020/course-shell/)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/terminal-basics>
