---
contentType: lesson
lessonId: lesson-dependency-hygiene
pathId: path-3
moduleId: module-security-in-production
title: Dependency hygiene
objectives:
  - Vulnerability scanning and automated update pull requests
  - Pinning and reviewing updates
  - Removing unused dependencies
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Dependency hygiene

Module: [Security in production](../modules/module-security-in-production.md)

_Where this fits: After secrets with azure key vault, this lesson moves to dependency hygiene so you can apply the previous concept with more depth and better engineering judgment._

Most of your code comes from dependencies, and so do many vulnerabilities. Keeping them up to date and scanned is basic production hygiene.

## Key concepts

- Vulnerability scanning and automated update pull requests
- Pinning and reviewing updates
- Removing unused dependencies

## Diagram

**Dependency Hygiene.** Vulnerability scanning and automated update pull requests; Pinning and reviewing updates

```mermaid
flowchart LR
manifest[Direct dependencies] --> dependencyGraph[Resolved dependency graph]
dependencyGraph --> scan[Vulnerability and licence scan]
dependencyGraph --> unused[Find unused packages]
scan --> decision{Risk or unsupported package?}
unused --> decision
decision -->|yes| update[Remove, update or pin reviewed version]
decision -->|no| lock[Commit lock file]
update --> tests[Build and test]
tests --> lock
lock --> automation[Automated update pull request]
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

### Real-world example: Dependency hygiene

In security in production, teams use dependency hygiene to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Turn on dependency scanning and automated updates for your repository, fix every high-severity finding and remove one unused package.

## Common mistakes

- Ignoring scanner alerts until there are hundreds
- Merging updates without running tests

## Check your understanding

1. Why remove unused dependencies?
2. How should automated update pull requests be handled?

## Learn more from official sources

- [GitHub code security (GitHub Docs)](https://docs.github.com/en/code-security)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)

## Explore further

**Words to search for:** dependency hygiene, security in production, dependency hygiene best practices, dependency hygiene design patterns, dependency hygiene trade-offs, dependency hygiene implementation checklist.

**Further reading:**

- [GitHub Docs](https://docs.github.com/)
- [OWASP](https://owasp.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/dependency-hygiene>
