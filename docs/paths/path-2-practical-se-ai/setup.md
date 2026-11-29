<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Before you start: set up your tools (Path 2)

Set up these tools before Path 2 starts. This ensures your machine can build full-stack applications, run tests and deploy to Azure without setup blockers during labs.

## 1. Node.js 20 LTS (required)

Path 2 uses React, TypeScript and npm scripts for frontend and automation work.

1. Install Node.js 20 LTS from nodejs.org.
2. On Windows you can use `winget install OpenJS.NodeJS.LTS`; on macOS you can use `brew install node@20`.
3. Reopen the terminal and confirm npm is available.

**Check it works:** `node --version`

- [Download Node.js](https://nodejs.org/en/download)
- [Install Node.js on Windows/macOS/Linux](https://nodejs.org/en/about/previous-releases)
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

1. Install Azure Data Studio or your preferred SQL client.
2. Install SQL extensions if prompted.
3. Connect to a sample SQL database and run a basic SELECT query.

**Check it works:** `Open your SQL client and run: SELECT 1;`

- [Azure Data Studio](https://learn.microsoft.com/en-us/azure-data-studio/download-azure-data-studio)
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

Track your setup on the learning platform: <https://learn.unindlabs.com/paths/practical-ai/setup>
