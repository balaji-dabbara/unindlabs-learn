---
contentType: lesson
lessonId: lesson-error-budgets
pathId: path-3
moduleId: module-reliability-engineering
title: Error budgets
objectives:
  - Calculating an error budget from an SLO
  - Burn rate and burn-rate alerts
  - Policies for when the budget runs out
estimatedEffort: about 40 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Error budgets

Module: [Reliability engineering](../modules/module-reliability-engineering.md)

_Where this fits: After slis & slos, this lesson moves to error budgets so you can apply the previous concept with more depth and better engineering judgment._

An error budget is the unreliability your SLO allows. It turns reliability into a shared decision about when to ship features and when to fix things.

## Key concepts

- Calculating an error budget from an SLO
- Burn rate and burn-rate alerts
- Policies for when the budget runs out

## Diagram

**Error Budgets.** Visual map for Error Budgets: from core concept to implementation checks and production-ready outcomes.

```mermaid
flowchart LR
  user[Learner goal]
  concept[Core concept\nError Budgets]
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

### Real-world example: Error budgets

In reliability engineering, teams use error budgets to reduce delivery risk and make decisions visible. A common pattern is to document assumptions early, validate with a small implementation, then review the outcome with peers before scaling changes.

## Try it

Calculate the error budget for your booking SLO, write a policy for what happens when it is spent, and set a burn-rate alert.

## Common mistakes

- Budgets nobody looks at
- Policies with no agreement from product owners

## Check your understanding

1. How do you calculate an error budget?
2. What is a burn rate?

## Learn more from official sources

- [The Site Reliability Workbook](https://sre.google/workbook/table-of-contents/)
- [Architecture Decision Records](https://adr.github.io/)

## Explore further

**Words to search for:** error budgets, reliability engineering, error budgets best practices, error budgets design patterns, error budgets trade-offs, error budgets implementation checklist.

**Further reading:**

- [Azure Monitor documentation](https://learn.microsoft.com/en-us/azure/azure-monitor/)
- [GitHub Docs](https://docs.github.com/)
- [Azure Kubernetes Service docs](https://learn.microsoft.com/en-us/azure/aks/)

Next: the module lab, [SLOs and load testing](../exercises/exercise-reliability-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/production-agentic/lessons/error-budgets>
