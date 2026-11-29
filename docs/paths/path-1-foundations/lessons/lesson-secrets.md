---
contentType: lesson
lessonId: lesson-secrets
pathId: path-1
moduleId: module-security-awareness
title: Secrets
objectives:
  - 'Keep secrets in configuration, environment variables or user secrets'
  - Use `.gitignore` for local secret files
  - Rotate a secret immediately if it leaks
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Secrets

Module: [Security awareness](../modules/module-security-awareness.md)

_Where this fits: Validation protects your app from bad input. Keeping secrets out of your code protects the keys and passwords your app depends on._

Secrets, such as passwords, API keys and connection strings, must never be in your code or repository. Once pushed, assume they are leaked.

## Key concepts

- Keep secrets in configuration, environment variables or user secrets
- Use `.gitignore` for local secret files
- Rotate a secret immediately if it leaks

## Diagram

**Keeping secrets out of the code.** Code reads secrets from configuration that lives outside the repository, so pushing to GitHub never leaks them.

```mermaid
flowchart LR
  code["Your code<br/>reads ConnectionString"]
  secrets[("User secrets or<br/>environment variables")]
  repo[("GitHub repository<br/>no secrets")]
  leak["Secret committed?<br/>Rotate it now"]
  secrets --> code
  code -->|"git push"| repo
  repo -.-> leak
  class code client
  class secrets data
  class repo data
  class leak external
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

### Leaked keys on GitHub

Automated bots scan public repositories for cloud keys and misuse them within minutes, which is why GitHub now scans pushes for secrets and blocks many of them.

### User secrets in .NET

Keep the connection string out of the repository.

```bash
dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:Tasks" "Data Source=tasks.db"
```

**Try it yourself:**

1. Run the commands from your Task Tracker API project folder.
2. Read the value in code with `builder.Configuration.GetConnectionString("Tasks")`.
3. Check that the value does not appear anywhere in your repository: `git grep "Data Source"`.

## Try it

Move your connection string into .NET user secrets and confirm it no longer appears anywhere in your repository.

## Common mistakes

- Committing a key ‘just for testing’
- Deleting a secret in a new commit and thinking it is gone from history

## Check your understanding

1. Where should a local development secret live?
2. What should you do if a secret is pushed?

## Learn more from official sources

- [Safe storage of app secrets (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/security/app-secrets)

## Explore further

**Secret stores on each cloud**

| Where | Service |
| --- | --- |
| Your machine (.NET) | User secrets (`dotnet user-secrets`) |
| Azure | Key Vault |
| AWS | Secrets Manager |
| Google Cloud | Secret Manager |
| GitHub Actions | Repository and environment secrets |

**Words to search for:** secret, API key, connection string, environment variable, secret manager, key rotation, secret scanning, `.env` file.

**Further reading:**

- [Secrets Management Cheat Sheet (OWASP)](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [About secret scanning (GitHub Docs)](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning)
- [Using secrets in GitHub Actions (GitHub Docs)](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets)
- [Azure Key Vault overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)

Next: the module lab, [Secure the task tracker](../exercises/exercise-security-awareness.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/secrets>
