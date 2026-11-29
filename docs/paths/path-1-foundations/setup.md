<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Before you start: set up your tools (Path 1)

Set up these tools before Milestone 1. It takes about an hour, and you only do it once. Tick each item when its check command works. You will learn how to use each tool properly in Milestone 1’s Developer setup and Learning with AI modules; this guide just gets them installed.

## 1. VS Code (required)

The code editor you will use for every lesson and lab.

1. Download and install VS Code for your operating system.
2. Windows shortcut: `winget install --id Microsoft.VisualStudioCode -e`. macOS shortcut: `brew install --cask visual-studio-code`.
3. Open VS Code, go to Extensions (Ctrl+Shift+X, or Cmd+Shift+X on macOS) and install C# Dev Kit and Python.

**Check it works:** `code --version`

- [Download VS Code](https://code.visualstudio.com/download)
- [Setup guide (Microsoft)](https://code.visualstudio.com/docs/setup/setup-overview)
- [C# Dev Kit extension](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit)
- [Python extension](https://marketplace.visualstudio.com/items?itemName=ms-python.python)

## 2. Git and a GitHub account (required)

Git saves the history of your work; GitHub is where you share it with mentors and teammates.

1. Install Git. Windows: `winget install --id Git.Git -e`. macOS: `brew install git` (or run `git --version` and accept the prompt to install the developer tools).
2. Create a free GitHub account. If you are a student, apply for the GitHub Student Developer Pack.
3. Tell Git who you are: `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`, using the email of your GitHub account.

**Check it works:** `git --version`

- [Download Git](https://git-scm.com/downloads)
- [Create a GitHub account](https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github)
- [GitHub Student Developer Pack (free tools for students)](https://education.github.com/pack)

## 3. .NET SDK 10 (required)

The toolkit that builds and runs your C# programs. Install the SDK, not just the runtime.

1. Install the .NET 10 SDK (the current long-term support version). Windows: `winget install --id Microsoft.DotNet.SDK.10 -e`. macOS: download the installer from the .NET website.
2. Close and reopen your terminal so it picks up the `dotnet` command.
3. Prove it works: `dotnet new console -o HelloSetup`, then `cd HelloSetup` and `dotnet run`. You should see “Hello, World!”.

**Check it works:** `dotnet --version`

- [Download .NET](https://dotnet.microsoft.com/en-us/download)
- [Install on Windows (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/install/windows)
- [Install on macOS (Microsoft Learn)](https://learn.microsoft.com/en-us/dotnet/core/install/macos)
- [C# in VS Code](https://code.visualstudio.com/docs/languages/dotnet)

## 4. Python 3 (required)

Used for scripts, data and AI work later in your learning; installing it now keeps your machine ready.

1. Install the latest Python 3. Windows: `winget install --id Python.Python.3.14 -e`, or use the python.org installer and tick “Add python.exe to PATH”. macOS: `brew install python`.
2. Close and reopen your terminal.
3. Prove it works: `python --version` (on macOS, `python3 --version`).

**Check it works:** `python --version`

- [Download Python](https://www.python.org/downloads/)
- [Python on Windows (python.org)](https://docs.python.org/3/using/windows.html)
- [Python in VS Code](https://code.visualstudio.com/docs/python/python-tutorial)

## 5. An AI coding assistant (choose one) (required)

You will use an AI assistant to learn, debug and review code from Milestone 1. Pick one; you do not need them all.

1. Recommended for beginners: GitHub Copilot, because it works inside VS Code and has a free plan. Sign in to VS Code with your GitHub account and enable Copilot from the Accounts menu or the Copilot icon in the status bar.
2. Alternatives: Claude Code or OpenAI Codex (agents you can use from the terminal or in VS Code), or Cursor (an editor based on VS Code with AI built in). Follow the setup link for the one you choose.
3. Prove it works: open the chat panel and ask “Explain what dotnet new console does”.

**Check it works:** Ask your assistant a question in VS Code or the terminal and get an answer.

- [GitHub Copilot (free plan; free Pro for verified students)](https://github.com/features/copilot)
- [Set up GitHub Copilot (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/set-up/set-up-for-self)
- [Claude Code](https://www.claude.com/product/claude-code)
- [Set up Claude Code](https://docs.claude.com/en/docs/claude-code/setup)
- [OpenAI Codex](https://openai.com/codex/)
- [Codex on GitHub](https://github.com/openai/codex)
- [Cursor](https://cursor.com/downloads)

Track your setup on the learning platform: <https://learn.unindlabs.com/paths/foundations/setup>
