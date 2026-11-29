<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Before you start: set up your tools (Path 2)

Set up the shared engineering tools before Path 2, then choose only the platform tools and Azure AI access you need for later milestones. Use a mentor-managed repository or sandbox if account permissions or cloud access are unavailable; do not create billable resources without approval.

## 1. Node.js 26 LTS (required)

Path 2 uses React, TypeScript and npm scripts for frontend and automation work.

1. Install the active Node.js 26 LTS release from the official downloads page.
2. On Windows you can use `winget install OpenJS.NodeJS.LTS`; on macOS use the official installer or `brew install node@26`.
3. Reopen the terminal and confirm npm is available.

**Check it works:** `node --version`

- [Download Node.js](https://nodejs.org/en/download)
- [Node.js release and support schedule](https://nodejs.org/en/about/previous-releases)
- [npm documentation](https://docs.npmjs.com/)

## 2. .NET SDK 10 (required)

Path 2 backend labs and API projects run on modern .NET and C#.

1. Install the .NET 10 SDK (SDK, not runtime-only).
2. Close and reopen the terminal.
3. Run a quick check by creating and running a console app.

**Check it works:** `dotnet --version`

- [Download .NET](https://dotnet.microsoft.com/en-us/download)
- [Install .NET on Windows](https://learn.microsoft.com/en-us/dotnet/core/install/windows)
- [Install .NET on macOS](https://learn.microsoft.com/en-us/dotnet/core/install/macos)

## 3. Azure CLI (required)

Path 2 includes cloud deployment, configuration and monitoring on Azure.

1. Install Azure CLI using the official install guide.
2. Sign in with `az login`.
3. Select the right subscription if you have more than one.

**Check it works:** `az --version`

- [Install Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli)
- [Azure CLI overview](https://learn.microsoft.com/en-us/cli/azure/what-is-azure-cli)
- [Create an Azure free account](https://azure.microsoft.com/en-us/free/)

## 4. SQL tooling (required)

Path 2 database modules require querying relational databases and validating schema changes.

1. Install the supported MSSQL extension in Visual Studio Code; Azure Data Studio retired on 28 February 2026 and should not be used for new setups.
2. Connect to a mentor-provided or local SQL Server/Azure SQL database.
3. Connect to a sample SQL database and run a basic SELECT query.

**Check it works:** `Open your SQL client and run: SELECT 1;`

- [MSSQL extension for Visual Studio Code](https://learn.microsoft.com/en-us/sql/tools/visual-studio-code-extensions/mssql/mssql-extension-visual-studio-code)
- [Azure Data Studio retirement and migration guidance](https://learn.microsoft.com/en-us/sql/tools/whats-happening-azure-data-studio)
- [SQL Server tools](https://learn.microsoft.com/en-us/sql/tools/overview-sql-tools)
- [SQL basics on Microsoft Learn](https://learn.microsoft.com/en-us/training/paths/get-started-querying-with-transact-sql/)

## 5. AI coding assistant (required)

Path 2 includes AI-assisted development, coding-agent workflows and MCP basics.

1. Choose an assistant you will use consistently during Path 2 (for example GitHub Copilot).
2. Sign in and complete setup in your editor.
3. Ask a test prompt about your current project and verify response quality.

**Check it works:** Ask one coding question in your assistant and confirm you receive a response.

- [GitHub Copilot](https://github.com/features/copilot)
- [Set up GitHub Copilot](https://docs.github.com/en/copilot/how-tos/set-up/set-up-for-self)
- [Model Context Protocol](https://modelcontextprotocol.io/)

## 6. Git and GitHub access (required)

Git branches, pull requests, code review and required CI checks are assessed throughout Path 2.

1. Install Git and configure your author name and email.
2. Sign in to GitHub and confirm you can access a course or personal practice repository.
3. Create a short-lived branch, commit a README change, push it and open a pull request.
4. If organisation settings prevent branch protection or Actions, ask your mentor for a managed team repository; do not weaken another repository's policies.

**Check it works:** Run `git --version`, `git config user.name` and `git config user.email`; confirm a practice pull request is visible in GitHub.

- [Install Git](https://git-scm.com/downloads)
- [Create a GitHub account](https://docs.github.com/en/get-started/start-your-journey/creating-an-account-on-github)
- [About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

## 7. Approved Azure AI and Search access (required)

Milestone 4 uses a model deployment and Azure AI Search; arrange an approved subscription or mentor-provided shared environment before that milestone.

1. Confirm with your mentor whether you will use an approved personal sandbox or a shared course environment; do not provision resources without approval.
2. Record the approved endpoint, model deployment name, region and Search service/index access method without putting credentials in source control.
3. Use the narrowest available role and follow the mentor's usage limits and cleanup instructions.
4. If service access or quota is unavailable, use the mentor-provided mock/shared environment and document the limitation rather than creating unapproved resources.

**Check it works:** Confirm the mentor-approved endpoint and deployment are reachable with your assigned identity, or record the approved shared/mock environment for the lab.

- [Azure OpenAI documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Azure AI Search documentation](https://learn.microsoft.com/en-us/azure/search/)
- [Azure OpenAI quotas and limits](https://learn.microsoft.com/en-us/azure/ai-services/openai/quotas-limits)

## 8. Tools for one chosen platform track

The platform milestone asks you to ship one small build, not install or complete every platform track.

1. Choose one track with your mentor; skip this item until the platform milestone if you have not chosen yet.
2. For Android, install Android Studio and an emulator; verify the sample app starts.
3. For iOS, use a Mac with Xcode and its simulator. Without a Mac, choose Android or an extension track unless your mentor provides supported remote Mac access.
4. For browser extensions, enable the browser's extension developer mode; for VS Code, run the sample in an Extension Development Host.

**Check it works:** Build and launch the sample for your chosen track, or confirm with your mentor that the track is available in the supported lab environment.

- [Android Studio installation](https://developer.android.com/studio/install)
- [Xcode and Apple platform development](https://developer.apple.com/xcode/)
- [Chrome extension development](https://developer.chrome.com/docs/extensions/get-started)
- [VS Code extension development](https://code.visualstudio.com/api/get-started/your-first-extension)

Track your setup on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/setup>
