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

**On Call Practice.** Rotations, escalation and handovers; Acknowledging, assessing and communicating

```mermaid
sequenceDiagram
participant Alert
participant Primary as Primary on-call
participant Secondary as Escalation
participant Lead as Incident lead
Alert->>Primary: Page with impact and runbook
Primary->>Primary: Acknowledge and assess severity
alt within response target
  Primary->>Lead: Declare incident and communicate
else needs help
  Primary->>Secondary: Escalate with evidence
  Secondary->>Lead: Join response
end
Lead-->>Primary: Assign mitigation and updates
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
