---
contentType: lesson
lessonId: lesson-on-call-practice
pathId: path-3
moduleId: module-incident-management
title: On-call practice
objectives:
  - 'Rotations, escalation and handovers'
  - 'Acknowledging, assessing and communicating'
  - Looking after yourself and the team
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: On-call practice

Module: [Incident management](../modules/module-incident-management.md)

_Where this fits: This module begins with on-call practice, setting the foundation for everything that follows in incident management. Focus on understanding the reasoning first, then map each idea to your project work._

Being on call means responding when production needs a human. Good on-call practice is calm, prepared and sustainable.

## Key concepts

- Rotations, escalation and handovers
- Acknowledging, assessing and communicating
- Looking after yourself and the team

## Diagram

**On Call Practice.** Visual map for On Call Practice: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nOn Call Practice]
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

### Real-world example: On-call practice

In incident management, teams use on-call practice to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Take part in a simulated on-call shift: acknowledge alerts, assess impact and write a handover note for the next person.

## Common mistakes

- Investigating silently without telling anyone
- Burning out because of noisy alerts

## Check your understanding

1. What should a handover note contain?
2. What is the first thing to do when an alert fires?

## Learn more from official sources

- [Site Reliability Engineering book](https://sre.google/sre-book/table-of-contents/)
- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)

## Explore further

**Words to search for:** on-call practice, incident management, on-call practice best practices, on-call practice design patterns, on-call practice trade-offs, on-call practice implementation checklist.

**Further reading:**

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [OWASP](https://owasp.org/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

Next: the module lab, [Incident drill](../exercises/exercise-incident-management.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/on-call-practice>
