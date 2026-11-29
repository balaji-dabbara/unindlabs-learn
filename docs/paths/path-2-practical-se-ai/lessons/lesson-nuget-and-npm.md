---
contentType: lesson
lessonId: lesson-nuget-and-npm
pathId: path-2
moduleId: module-developer-tooling
title: NuGet & npm
objectives:
  - 'Adding, updating and removing packages'
  - Version ranges and lock files for reproducible builds
  - Checking a package’s health and licence before you add it
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: NuGet & npm

Module: [Developer tooling](../modules/module-developer-tooling.md)

_Where this fits: After visual studio & vs code debugging, this lesson moves to nuget & npm so you can apply the previous concept with more depth and better engineering judgment._

Package managers let you reuse other people’s code safely. NuGet serves .NET and npm serves JavaScript; both need care to keep projects secure and reproducible.

## Key concepts

- Adding, updating and removing packages
- Version ranges and lock files for reproducible builds
- Checking a package’s health and licence before you add it

## Diagram

**Nuget And Npm.** Adding, updating and removing packages; Version ranges and lock files for reproducible builds

```mermaid
flowchart LR
manifest[Project manifest] --> resolver[Package manager resolves versions]
resolver --> lock[Lock file records exact graph]
lock --> restore[Restore reproducibly]
registry[Package registry] --> resolver
advisory[Security advisories] --> review[Review package health and licence]
review --> manifest
lock --> ci[CI uses same dependency graph]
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

### Reproducible client dependencies

A React teammate adds a package and commits the updated `package-lock.json`; another teammate runs `npm ci` and gets the same dependency tree. Before merging, the team checks the package's maintenance, licence and advisories instead of adding it only because a code sample used it.

## Try it

Add a NuGet package to your project, use it, and write a short note on why you chose it, its licence and how actively it is maintained.

## Common mistakes

- Adding a package for something a few lines of code would do
- Ignoring security warnings on dependencies

## Check your understanding

1. What does a lock file do?
2. What should you check before adding a package?

## Learn more from official sources

- [NuGet documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/nuget/)
- [React documentation](https://react.dev/)

## Explore further

**Words to search for:** nuget & npm, developer tooling, nuget & npm best practices, nuget & npm design patterns, nuget & npm trade-offs, nuget & npm implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [OWASP](https://owasp.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

Next: the module lab, [Script your setup](../exercises/exercise-developer-tooling.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/nuget-and-npm>
