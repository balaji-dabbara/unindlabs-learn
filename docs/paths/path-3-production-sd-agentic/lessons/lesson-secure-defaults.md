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
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Secure defaults

Module: [Security in production](../modules/module-security-in-production.md)

Secure defaults mean the safe option is the easy one: HTTPS only, least privilege, input validation and safe error messages.

## Key concepts

- The OWASP Top 10 as a checklist
- HTTPS, security headers and safe error responses
- Threat modelling with STRIDE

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

Next: the module lab, [Threat model and secrets](../exercises/exercise-security-in-production.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/secure-defaults>
