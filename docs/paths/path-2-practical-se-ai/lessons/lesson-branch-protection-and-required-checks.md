---
contentType: lesson
lessonId: lesson-branch-protection-and-required-checks
pathId: path-2
moduleId: module-continuous-integration
title: Branch protection & required checks
objectives:
  - Protecting `main`
  - Required status checks and required reviews
  - Rules for administrators too
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Branch protection & required checks

Module: [Continuous integration](../modules/module-continuous-integration.md)

Branch protection makes the rules real: no merging without passing checks and a review. It turns good intentions into a guarantee.

## Key concepts

- Protecting `main`
- Required status checks and required reviews
- Rules for administrators too

## Try it

Protect `main` so a pull request needs a passing CI check and one approval. Prove it by trying to merge a failing pull request.

## Common mistakes

- Allowing administrators to bypass every rule
- Required checks that never run, blocking every merge

## Check your understanding

1. What does a required status check do?
2. Why protect `main` even in a small team?

## Learn more from official sources

- [Pull requests (GitHub Docs)](https://docs.github.com/en/pull-requests)

Next: the module lab, [CI pipeline](../exercises/exercise-continuous-integration.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/branch-protection-and-required-checks>
