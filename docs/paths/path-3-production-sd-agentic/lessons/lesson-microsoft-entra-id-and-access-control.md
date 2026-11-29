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
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Microsoft Entra ID & access control

Module: [Security in production](../modules/module-security-in-production.md)

_Where this fits: This module begins with microsoft entra id & access control, setting the foundation for everything that follows in security in production. Focus on understanding the reasoning first, then map each idea to your project work._

Microsoft Entra ID provides identity for users and services. Role-based access control makes sure each one can do only what it needs.

## Key concepts

- App registrations, tokens and scopes
- Role-based access control for users and for Azure resources
- Managed identities for services

## Diagram

**Microsoft Entra Id And Access Control.** App registrations, tokens and scopes; Role-based access control for users and for Azure resources

```mermaid
sequenceDiagram
actor User
participant App
participant Entra as Microsoft Entra ID
participant API
participant Resource as Azure resource
User->>App: Sign in
App->>Entra: Request delegated token with scopes
Entra-->>App: Signed access token
App->>API: Token
API->>API: Validate token and policy
API->>Resource: Managed identity with narrow RBAC role
Resource-->>API: Permitted operation
API-->>App: Response
```

## In the real world

_Real products are simplified here to show the idea._

### Real-world example: Microsoft Entra ID & access control

In security in production, teams use microsoft entra id & access control to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [Azure App Service documentation](https://learn.microsoft.com/en-us/azure/app-service/)

## Explore further

**Words to search for:** microsoft entra id & access control, security in production, microsoft entra id & access control best practices, microsoft entra id & access control design patterns, microsoft entra id & access control trade-offs, microsoft entra id & access control implementation checklist.

**Further reading:**

- [Azure Key Vault documentation](https://learn.microsoft.com/en-us/azure/key-vault/)
- [Microsoft Learn](https://learn.microsoft.com/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/microsoft-entra-id-and-access-control>
