---
contentType: lesson
lessonId: lesson-secure-defaults
pathId: path-3
moduleId: module-security-in-production
title: Secure defaults
objectives:
  - The OWASP Top 10 as a checklist
  - 'HTTPS, security headers and safe error responses'
  - Threat modelling with STRIDE
estimatedEffort: about 45 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Secure defaults

Module: [Security in production](../modules/module-security-in-production.md)

_Where this fits: After dependency hygiene, this lesson moves to secure defaults so you can apply the previous concept with more depth and better engineering judgment._

Secure defaults mean the safe option is the easy one: HTTPS only, least privilege, input validation and safe error messages.

## Key concepts

- The OWASP Top 10 as a checklist
- HTTPS, security headers and safe error responses
- Threat modelling with STRIDE

## Diagram

**Secure Defaults.** Visual map for Secure Defaults: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nSecure Defaults]
  design[Design and reasoning]
  build[Implementation steps]
  check[Validation and quality checks]
  outcome[Production-ready outcome]

  user --> concept
  concept --> design
  design --> build
  build --> check
  check --> outcome

  class user user
  class concept,design,build service
  class check data
  class outcome external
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

### Real-world example: Secure defaults

In security in production, teams use secure defaults to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Run a STRIDE threat model on your service, then check it against the OWASP Top 10 and fix the top three risks.

## Common mistakes

- Detailed error messages that reveal internals
- Security added at the end instead of designed in

## Check your understanding

1. What does STRIDE stand for?
2. Name three items from the OWASP Top 10.

## Learn more from official sources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Threat modelling tool (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool)

## Explore further

**Words to search for:** secure defaults, security in production, secure defaults best practices, secure defaults design patterns, secure defaults trade-offs, secure defaults implementation checklist.

**Further reading:**

- [OWASP](https://owasp.org/)
- [Architecture Decision Records](https://adr.github.io/)
- [AWS Architecture Center](https://aws.amazon.com/architecture/)

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/secure-defaults>
