---
contentType: lesson
lessonId: lesson-ci-cd-overview
pathId: path-1
moduleId: module-deployment-concepts
title: CI/CD overview
objectives:
  - 'Continuous integration: build and test every change automatically'
  - 'Continuous delivery: every passing change is ready to deploy'
  - Pipelines run in services such as GitHub Actions
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: CI/CD overview

Module: [Deployment concepts](../modules/module-deployment-concepts.md)

_Where this fits: Hosting gives your app somewhere to run. CI/CD gets every change there automatically, building and testing it on the way._

CI/CD automates building, testing and deploying every change, so releases are frequent, safe and boring.

## Key concepts

- Continuous integration: build and test every change automatically
- Continuous delivery: every passing change is ready to deploy
- Pipelines run in services such as GitHub Actions

## Diagram

**A CI/CD pipeline.** Every push builds and tests the code automatically. Only changes that pass can be deployed.

```mermaid
flowchart LR
  push["git push"]
  build["Build"]
  test["Run tests"]
  pass{"All pass?"}
  deploy["Deploy"]
  stop["Stop and report<br/>the failure"]
  push --> build --> test --> pass
  pass -->|"yes"| deploy
  pass -->|"no"| stop
  class push client
  class build,test,deploy service
  class stop external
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

### A GitHub Actions workflow

Build and test on every push.

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-dotnet@v4
        with:
          dotnet-version: 10.0.x
      - run: dotnet test
```

**Try it yourself:**

1. In your repository, save the file as `.github/workflows/ci.yml`.
2. Commit and push it to GitHub.
3. Open the Actions tab of your repository on GitHub and watch the workflow run.

### Pipelines on each cloud

Besides GitHub Actions, Azure DevOps Pipelines, AWS CodePipeline and Google Cloud Build all run the same build, test and deploy steps.

## Try it

Write a GitHub Actions workflow that builds and tests your project on every push, and break a test to see it fail.

## Common mistakes

- Pipelines nobody looks at when they fail
- Deploying even when tests fail

## Check your understanding

1. What is continuous integration?
2. Why should a failing test stop a deployment?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)

## Explore further

**CI/CD services**

| Service | Configured in | Common with |
| --- | --- | --- |
| GitHub Actions | `.github/workflows/*.yml` | Projects on GitHub |
| Azure Pipelines | `azure-pipelines.yml` | Azure DevOps teams |
| GitLab CI/CD | `.gitlab-ci.yml` | Projects on GitLab |
| AWS CodePipeline, Google Cloud Build | Cloud console or YAML | Teams deploying to that cloud |

**Words to search for:** continuous integration (CI), continuous delivery (CD), pipeline, workflow, build artifact, status check, environment approval.

**Further reading:**

- [Understanding GitHub Actions (GitHub Docs)](https://docs.github.com/en/actions/get-started/understand-github-actions)
- [Building and testing .NET with GitHub Actions](https://docs.github.com/en/actions/tutorials/build-and-test-code/net)
- [Continuous integration (Martin Fowler)](https://martinfowler.com/articles/continuousIntegration.html)

Next: the module lab, [Plan a deployment](../exercises/exercise-deployment-concepts.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/ci-cd-overview>
