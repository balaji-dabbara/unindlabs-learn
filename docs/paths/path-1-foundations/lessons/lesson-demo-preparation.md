---
contentType: lesson
lessonId: lesson-demo-preparation
pathId: path-1
moduleId: module-product-delivery
title: Demo preparation
objectives:
  - 'Plan around user journeys, not code'
  - Prepare realistic data and a backup plan
  - Show one error case to prove it is robust
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Demo preparation

Module: [Product delivery](../modules/module-product-delivery.md)

_Where this fits: Your app is secure, deployable and observable. The last step is delivering it to people, which starts with a demo that proves it works._

A demo shows people your software working. Good demos follow real user journeys and are rehearsed, so they work on the day.

## Key concepts

- Plan around user journeys, not code
- Prepare realistic data and a backup plan
- Show one error case to prove it is robust

## Diagram

**Building a demo.** Plan around user journeys, prepare realistic data and a backup, rehearse, and show one error case.

```mermaid
flowchart LR
  journeys["Pick two<br/>user journeys"]
  data["Prepare realistic data"]
  error["Include one<br/>error case"]
  backup["Backup plan<br/>recording or screenshots"]
  rehearse["Rehearse"]
  demo(["Live demo"])
  journeys --> data --> error --> backup --> rehearse --> demo
  class journeys,data,error,backup client
  class rehearse service
  class demo user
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

### Product launches

Product launches and conference keynotes are rehearsed many times with prepared data and backup recordings, because live demos fail in surprising ways.

## Try it

Write a demo script for your capstone with two user journeys and one error case, and rehearse it once.

## Common mistakes

- Demoing on a setup you have never tested
- Showing slides instead of software

## Check your understanding

1. What should a demo be built around?
2. Why show an error case?

## Learn more from official sources

- [The Scrum Guide](https://scrumguides.org/scrum-guide.html)

## Explore further

**A five-minute demo plan**

| Minute | Do |
| --- | --- |
| 0–1 | The problem and who has it |
| 1–3 | The main user journey, live, with realistic data |
| 3–4 | One thing you are proud of and one trade-off |
| 4–5 | What is next, then questions |

**Words to search for:** sprint review, demo script, happy path, seed data, backup plan, storytelling, audience.

**Further reading:**

- [Sprint review (Scrum.org)](https://www.scrum.org/resources/what-is-a-sprint-review)
- [Sprint reviews (Atlassian)](https://www.atlassian.com/agile/scrum/sprint-reviews)
- [Mermaid: diagrams for demo slides and READMEs](https://mermaid.js.org/intro/)

Next: the module lab, [Rehearse, gather feedback, improve](../exercises/exercise-product-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/demo-preparation>
