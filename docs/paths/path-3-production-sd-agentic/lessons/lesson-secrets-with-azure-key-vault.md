---
contentType: lesson
lessonId: lesson-secrets-with-azure-key-vault
pathId: path-3
moduleId: module-security-in-production
title: Secrets with Azure Key Vault
objectives:
  - 'Storing secrets, keys and certificates in Key Vault'
  - Reading secrets with managed identity
  - Rotation and auditing
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Secrets with Azure Key Vault

Module: [Security in production](../modules/module-security-in-production.md)

Secrets such as keys and connection strings must never live in code. Azure Key Vault stores them securely and controls who can read them.

## Key concepts

- Storing secrets, keys and certificates in Key Vault
- Reading secrets with managed identity
- Rotation and auditing

## Try it

Move every secret your service uses into Key Vault, read them with managed identity and prove no secret remains in the repository or pipeline logs.

## Common mistakes

- Secrets in app settings that everyone can see
- Never rotating keys

## Check your understanding

1. Why use managed identity to read from Key Vault?
2. What does secret rotation protect against?

## Learn more from official sources

- [Azure Key Vault documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/key-vault/)

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/secrets-with-azure-key-vault>
