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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Dependency hygiene

Module: [Security in production](../modules/module-security-in-production.md)

Most of your code comes from dependencies, and so do many vulnerabilities. Keeping them up to date and scanned is basic production hygiene.

## Key concepts

- Vulnerability scanning and automated update pull requests
- Pinning and reviewing updates
- Removing unused dependencies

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

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/dependency-hygiene>
