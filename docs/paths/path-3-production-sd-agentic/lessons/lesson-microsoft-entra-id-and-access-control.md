---
contentType: lesson
lessonId: lesson-microsoft-entra-id-and-access-control
pathId: path-3
moduleId: module-security-in-production
title: Microsoft Entra ID & access control
objectives:
  - 'App registrations, tokens and scopes'
  - Role-based access control for users and for Azure resources
  - Managed identities for services
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Microsoft Entra ID & access control

Module: [Security in production](../modules/module-security-in-production.md)

Microsoft Entra ID provides identity for users and services. Role-based access control makes sure each one can do only what it needs.

## Key concepts

- App registrations, tokens and scopes
- Role-based access control for users and for Azure resources
- Managed identities for services

## Try it

Add Entra ID sign-in to your API with two roles, and give the API a managed identity to reach the database without a password.

## Common mistakes

- Granting Owner or Contributor when a narrow role would do
- Shared accounts for services

## Check your understanding

1. What is a managed identity?
2. Why prefer narrow roles?

## Learn more from official sources

- [Microsoft Entra ID documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/)

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/microsoft-entra-id-and-access-control>
