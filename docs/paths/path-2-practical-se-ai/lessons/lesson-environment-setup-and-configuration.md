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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Environment setup & configuration

Module: [Developer tooling](../modules/module-developer-tooling.md)

The same code runs in development, test and production with different settings. Configuration keeps those differences out of the code and keeps secrets safe.

## Key concepts

- `appsettings.json`, environment-specific files and environment variables
- User secrets for local development
- Never committing secrets or machine-specific paths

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

Next: the module lab, [Script your setup](../exercises/exercise-developer-tooling.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/environment-setup-and-configuration>
