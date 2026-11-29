---
contentType: lesson
lessonId: lesson-deploying-from-github-actions
pathId: path-2
moduleId: module-cloud-basics-on-azure
title: Deploying from GitHub Actions
objectives:
  - Deploy jobs that run after tests pass
  - Environments with approvals for production
  - Authenticating to Azure without long-lived secrets (OpenID Connect)
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Deploying from GitHub Actions

Module: [Cloud basics on Azure](../modules/module-cloud-basics-on-azure.md)

Deploying from a pipeline makes every release repeatable and traceable. Nobody should need to deploy from their own machine.

## Key concepts

- Deploy jobs that run after tests pass
- Environments with approvals for production
- Authenticating to Azure without long-lived secrets (OpenID Connect)

## Try it

Extend your workflow to deploy to staging on merge to `main` and to production after a manual approval.

## Common mistakes

- Deploying even when tests fail
- Storing broad cloud credentials as repository secrets

## Check your understanding

1. What does an environment approval add?
2. Why prefer OpenID Connect over stored credentials?

## Learn more from official sources

- [Using environments for deployment (GitHub Docs)](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)

Next: the module lab, [Deploy through a pipeline](../exercises/exercise-cloud-basics-on-azure.md). On the learning platform: <https://learn.unindlabs.com/paths/practical-ai/lessons/deploying-from-github-actions>
