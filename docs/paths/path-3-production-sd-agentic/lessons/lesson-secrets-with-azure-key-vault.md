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
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Secrets with Azure Key Vault

Module: [Security in production](../modules/module-security-in-production.md)

_Where this fits: After microsoft entra id & access control, this lesson moves to secrets with azure key vault so you can apply the previous concept with more depth and better engineering judgment._

Secrets such as keys and connection strings must never live in code. Azure Key Vault stores them securely and controls who can read them.

## Key concepts

- Storing secrets, keys and certificates in Key Vault
- Reading secrets with managed identity
- Rotation and auditing

## Diagram

**Secrets With Azure Key Vault.** Storing secrets, keys and certificates in Key Vault; Reading secrets with managed identity

```mermaid
sequenceDiagram
participant App as Azure workload
participant Identity as Managed identity
participant Entra as Entra ID
participant Vault as Key Vault
App->>Identity: Request token
Identity->>Entra: Workload identity assertion
Entra-->>Identity: Short-lived token
Identity->>Vault: Read named secret
Vault->>Vault: Check role and access policy
Vault-->>App: Secret value over TLS
App->>App: Use in memory and never log it
Note over App,Vault: Rotation and audit logs limit exposure
```

## In the real world

_Real products are simplified here to show the idea._

### Real-world example: Secrets with Azure Key Vault

In security in production, teams use secrets with azure key vault to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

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
- [Azure Kubernetes Service docs](https://learn.microsoft.com/en-us/azure/aks/)

## Explore further

**Words to search for:** secrets with azure key vault, security in production, secrets with azure key vault best practices, secrets with azure key vault design patterns, secrets with azure key vault trade-offs, secrets with azure key vault implementation checklist.

**Further reading:**

- [OWASP](https://owasp.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Azure Architecture Center](https://learn.microsoft.com/en-us/azure/architecture/)

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/secrets-with-azure-key-vault>
