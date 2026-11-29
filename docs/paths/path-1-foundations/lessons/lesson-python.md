---
contentType: lesson
lessonId: lesson-python
pathId: path-1
moduleId: module-developer-setup
title: Python
objectives:
  - 'Checking your install with `python --version` (`py --version` on Windows, `python3` on macOS)'
  - 'Running code two ways: the interactive prompt (REPL) and `.py` script files'
  - Installing packages with `pip` inside a virtual environment (`python -m venv .venv`)
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Python

Module: [Developer setup](../modules/module-developer-setup.md)

_Where this fits: The .NET SDK runs your C#. Python is the second language in this path, used for scripts, data and AI tools, so you set it up next and see how it runs code differently._

Python is a general-purpose language known for short, readable code. It is used for scripts, automation, data analysis and most AI work. In this path C# is the main language for building applications, and Python is the second language you use for scripts, data and AI.

## Key concepts

- Checking your install with `python --version` (`py --version` on Windows, `python3` on macOS)
- Running code two ways: the interactive prompt (REPL) and `.py` script files
- Installing packages with `pip` inside a virtual environment (`python -m venv .venv`)

## Diagram

**How Python runs your code.** The python command runs a script from the top, or opens the interactive prompt. Each project keeps its own packages in a virtual environment.

```mermaid
flowchart LR
  script["hello.py<br/>your script"]
  repl["python<br/>interactive prompt"]
  interp["Python interpreter"]
  result(["Output in the terminal"])
  pypi[("PyPI<br/>package index")]
  pip["pip install"]
  venv[(".venv<br/>this project's packages")]
  script --> interp
  repl --> interp
  interp --> result
  pypi --> pip --> venv
  venv -. imported by .-> interp
  class script,repl client
  class interp,pip service
  class venv,pypi data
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

### Where you have already met Python

Python is behind much of what you use: web back ends built with frameworks such as Django and FastAPI, the data analysis behind dashboards, and most AI model training, with libraries such as PyTorch. Open-source command-line tools such as the Azure CLI and the AWS CLI are written in Python too.

### Your first Python script

A script is a text file of Python statements, run from the top.

```python
name = input("What is your name? ")
print(f"Hello, {name}! Python is ready.")
```

**Try it yourself:**

1. In VS Code, create a file called `hello.py` and paste the code above.
2. In the terminal, run `python hello.py` (`py hello.py` on Windows if `python` is not found).
3. Type your name and press Enter.

### A virtual environment per project

Each project keeps its own packages in `.venv`, so projects never break each other.

```bash
python -m venv .venv
.venv\Scripts\activate        # Windows (PowerShell)
source .venv/bin/activate      # macOS or Linux
pip install requests
pip list
```

**Try it yourself:**

1. Open a terminal in an empty project folder.
2. Run the first line, then only the activate line for your operating system.
3. Run the `pip` lines and check `requests` appears in the list. Type `deactivate` when you are done.

## Try it

Create `hello.py` that asks for your name and prints a greeting, and run it from the VS Code terminal. Then create a virtual environment, activate it and install the `requests` package inside it. Record each command in `SETUP.md`.

## Common mistakes

- Installing packages globally instead of in a virtual environment
- Not ticking “Add python.exe to PATH” on Windows, so `python` is not found
- Mixing tabs and spaces: indentation is part of Python’s syntax

## Check your understanding

1. What is the difference between the Python REPL and a script?
2. Why does each project get its own virtual environment?

## Learn more from official sources

- [Using Python on Windows (Python docs)](https://docs.python.org/3/using/windows.html)
- [Getting started with Python in VS Code](https://code.visualstudio.com/docs/python/python-tutorial)

## Explore further

**C# with .NET and Python, side by side**

|  | C# with .NET | Python |
| --- | --- | --- |
| Check the install | `dotnet --version` | `python --version` (`py --version` on Windows) |
| Run code | `dotnet run` in a project folder | `python app.py` |
| Try one line | No built-in prompt; use a small console project | `python` opens the interactive prompt |
| Add a library | `dotnet add package Name` (NuGet) | `pip install name` (PyPI) in a venv |
| Strong at | Web APIs, business apps, games (Unity) | Scripts, data analysis, AI and machine learning |

**Words to search for:** interpreter, REPL, virtual environment (venv), pip, PyPI, PEP 8, requirements.txt, Jupyter notebook.

**Further reading:**

- [Python tutorial: whetting your appetite](https://docs.python.org/3/tutorial/appetite.html)
- [Virtual environments and packages (Python tutorial)](https://docs.python.org/3/tutorial/venv.html)
- [PEP 8: style guide for Python code](https://peps.python.org/pep-0008/)
- [Python Package Index (PyPI)](https://pypi.org/)

Next: the module lab, [Set up your workbench](../exercises/exercise-developer-setup.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/python>
