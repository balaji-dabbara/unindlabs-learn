---
contentType: lesson
lessonId: lesson-sketching-client-api-and-database
pathId: path-1
moduleId: module-designing-a-small-app
title: 'Sketching client, API and database'
objectives:
  - 'The three tiers: client, API and database'
  - Drawing a request flowing from a click to the database and back
  - Labelling data and endpoints on the diagram
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Sketching client, API and database

Module: [Designing a small app](../modules/module-designing-a-small-app.md)

A quick diagram of the browser, API and database shows how your app fits together before you build it. It helps you spot missing pieces early.

## Key concepts

- The three tiers: client, API and database
- Drawing a request flowing from a click to the database and back
- Labelling data and endpoints on the diagram

## Diagram

**The three tiers of a simple web app.** The browser shows the interface, the API holds the rules, and the database stores the data. Every user action travels through all three and back.

```mermaid
flowchart LR
  user(["Student"])
  browser["Browser<br/>HTML, CSS, JavaScript"]
  api["ASP.NET Core API<br/>validation and rules"]
  db[("SQLite database<br/>tasks table")]
  user -->|"click Add"| browser
  browser -->|"POST /tasks"| api
  api -->|"INSERT"| db
  api -.->|"201 Created + JSON"| browser
  class user user
  class browser client
  class api service
  class db data
%% Shared Unind styles, appended to every diagram. Use them with `class <node ids> <style>`.
  classDef user fill:#fff4ec,stroke:#f26a21,color:#7a3410
  classDef client fill:#eef2fa,stroke:#142b5c,color:#142b5c
  classDef service fill:#142b5c,stroke:#142b5c,color:#ffffff
  classDef data fill:#e8f5ee,stroke:#257f55,color:#174f35
  classDef queue fill:#f5f7fb,stroke:#68738b,color:#2b3550
  classDef agent fill:#fde7d9,stroke:#c2500f,color:#7a3410
  classDef external fill:#ffffff,stroke:#68738b,color:#2b3550,stroke-dasharray:6 4
```

## Try it

Draw the architecture of your milestone project and trace one user action, such as adding a task, through every part. Note which endpoint and which table it touches.

## Common mistakes

- Diagrams so detailed they take longer than the code
- Leaving out where data is validated

## Check your understanding

1. What are the three tiers of a simple web app?
2. Where should input be validated?

## Learn more from official sources

- [The C4 model for software architecture](https://c4model.com/)

Next: the module lab, [One-page design note](../exercises/exercise-designing-a-small-app.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/sketching-client-api-and-database>
