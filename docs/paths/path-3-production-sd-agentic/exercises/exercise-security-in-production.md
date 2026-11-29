---
contentType: exercise
exerciseId: exercise-security-in-production
pathId: path-3
moduleId: module-security-in-production
title: Threat model and secrets
task: Find the main threats to your system and close them before go-live.
acceptanceCriteria:
  - 'No secrets in code, configuration files or pipeline logs.'
  - A user without the right role gets 403.
  - The threat model lists a mitigation for each of the top five threats.
submissionType: code
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Threat model and secrets

Module: [Security in production](../modules/module-security-in-production.md)

Find the main threats to your system and close them before go-live.

## Tasks

1. Draw a data-flow diagram and run a STRIDE threat model.
2. Move every secret to Azure Key Vault and use managed identity.
3. Add Microsoft Entra ID sign-in with role-based access.
4. Scan dependencies and fix every high-severity issue.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- No secrets in code, configuration files or pipeline logs.
- A user without the right role gets 403.
- The threat model lists a mitigation for each of the top five threats.

## Estimated time

About 4 h 45 min of focused work, not counting the stretch goal.

## Submit

Code in your repository, shared with your mentor for review.

## Stretch goal

Add secret scanning to CI.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/security-in-production>
