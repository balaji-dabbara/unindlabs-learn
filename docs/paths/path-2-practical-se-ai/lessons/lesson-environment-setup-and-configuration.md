---
contentType: lesson
lessonId: lesson-environment-setup-and-configuration
pathId: path-2
moduleId: module-developer-tooling
title: Environment setup & configuration
objectives:
  - '`appsettings.json`, environment-specific files and environment variables'
  - User secrets for local development
  - Never committing secrets or machine-specific paths
estimatedEffort: about 35 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Environment setup & configuration

Module: [Developer tooling](../modules/module-developer-tooling.md)

_Where this fits: After nuget & npm, this lesson moves to environment setup & configuration so you can apply the previous concept with more depth and better engineering judgment._

The same code runs in development, test and production with different settings. Configuration keeps those differences out of the code and keeps secrets safe.

## Key concepts

- `appsettings.json`, environment-specific files and environment variables
- User secrets for local development
- Never committing secrets or machine-specific paths

## Diagram

**Environment Setup And Configuration.** `appsettings.json`, environment-specific files and environment variables; User secrets for local development

```mermaid
flowchart TD
defaults[Safe application defaults] --> config[Configuration provider]
json[appsettings.json] --> config
environment[Environment-specific settings] --> config
variables[Environment variables] --> config
secrets[Local user secrets or managed secret store] --> config
config --> options[Validated options]
options --> app[Application services]
repo[Git repository] -. never contains .-> secrets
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

### Keeping environment configuration out of code

The same API build points to a local database in development and a managed database in staging through environment configuration. A connection string is supplied by local user secrets or the platform's secret store, never committed in `appsettings.json`.

## Try it

Move every hard-coded setting in your project into configuration, use user secrets for the connection string, and document each setting in the README.

## Common mistakes

- Connection strings in source code
- Settings that only work on one laptop

## Check your understanding

1. Where should a local development secret live?
2. How does ASP.NET Core decide which configuration value wins?

## Learn more from official sources

- [Configuration in ASP.NET Core (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/configuration/)
- [.NET documentation](https://learn.microsoft.com/en-us/dotnet/)

## Explore further

**Words to search for:** environment setup & configuration, developer tooling, environment setup & configuration best practices, environment setup & configuration design patterns, environment setup & configuration trade-offs, environment setup & configuration implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [Azure Container Apps docs](https://learn.microsoft.com/en-us/azure/container-apps/)
- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)

Next: the module lab, [Script your setup](../exercises/exercise-developer-tooling.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/environment-setup-and-configuration>
