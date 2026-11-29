---
contentType: lesson
lessonId: lesson-github-actions-and-azure-devops-pipelines
pathId: path-3
moduleId: module-ci-cd-pipelines
title: GitHub Actions & Azure DevOps Pipelines
objectives:
  - 'Multi-stage pipelines: build, test, scan, deploy'
  - Reusable workflows and templates
  - Secure authentication to the cloud
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: GitHub Actions & Azure DevOps Pipelines

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

GitHub Actions and Azure DevOps Pipelines both automate build, test and release. Knowing both makes you useful on almost any Microsoft-stack team.

## Key concepts

- Multi-stage pipelines: build, test, scan, deploy
- Reusable workflows and templates
- Secure authentication to the cloud

## Try it

Build a multi-stage pipeline for your service with a security scan and an approval before production. Write the same build stage in Azure DevOps YAML.

## Common mistakes

- Copy-pasted pipelines that drift apart
- Pipelines that deploy without scanning

## Check your understanding

1. What stages should a release pipeline have?
2. Why use reusable templates?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [Azure Pipelines documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/devops/pipelines/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/github-actions-and-azure-devops-pipelines>
