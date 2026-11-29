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
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: GitHub Actions & Azure DevOps Pipelines

Module: [CI/CD pipelines](../modules/module-ci-cd-pipelines.md)

_Where this fits: This module begins with github actions & azure devops pipelines, setting the foundation for everything that follows in ci/cd pipelines. Focus on understanding the reasoning first, then map each idea to your project work._

GitHub Actions and Azure DevOps Pipelines both automate build, test and release. Knowing both makes you useful on almost any Microsoft-stack team.

## Key concepts

- Multi-stage pipelines: build, test, scan, deploy
- Reusable workflows and templates
- Secure authentication to the cloud

## Diagram

**Github Actions And Azure Devops Pipelines.** Multi-stage pipelines: build, test, scan, deploy; Reusable workflows and templates

```mermaid
flowchart LR
commit[Commit or pull request] --> build[Build once]
build --> test[Unit and integration tests]
test --> scan[Dependency and security scan]
scan --> artifact[Versioned artifact]
artifact --> staging[Deploy to staging]
staging --> approval[Approval gate]
approval --> production[Deploy same artifact]
identity[OIDC federated identity] --> production
production --> verify[Smoke test and health verification]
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

### Real-world example: GitHub Actions & Azure DevOps Pipelines

In ci/cd pipelines, teams use github actions & azure devops pipelines to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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

## Explore further

**Words to search for:** github actions & azure devops pipelines, ci/cd pipelines, github actions & azure devops pipelines best practices, github actions & azure devops pipelines design patterns, github actions & azure devops pipelines trade-offs, github actions & azure devops pipelines implementation checklist.

**Further reading:**

- [Git documentation](https://git-scm.com/doc)
- [Microsoft Learn](https://learn.microsoft.com/)
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)

Next: the module lab, [Safe release pipeline](../exercises/exercise-ci-cd-pipelines.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/github-actions-and-azure-devops-pipelines>
