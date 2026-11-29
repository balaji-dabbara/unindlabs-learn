---
contentType: lesson
lessonId: lesson-release-workflow
pathId: path-4
moduleId: module-engineering-baseline-in-the-squad
title: Release workflow
objectives:
  - The release pipeline and its stages
  - Approvals and release windows
  - Verifying a change after it is live
estimatedEffort: milestone-based
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Release workflow

Module: [Engineering baseline in the squad](../modules/module-engineering-baseline-in-the-squad.md)

A release is how your work reaches users. Learning the squad’s release workflow, including its safety checks, is part of owning your changes.

## Key concepts

- The release pipeline and its stages
- Approvals and release windows
- Verifying a change after it is live

## Diagram

**A squad release workflow.** Work flows from a ticket through review and CI to staging, then a flagged production release that the author verifies with metrics.

```mermaid
flowchart LR
  ticket["Ticket<br/>acceptance criteria"]
  pr["Pull request<br/>review + CI"]
  staging[("Staging")]
  flag[("Production<br/>behind a flag")]
  verify(["Verify metrics<br/>and logs"])
  ticket --> pr
  pr -->|"merge"| staging
  staging -->|"approved release"| flag
  flag --> verify
  verify -.->|"expand or roll back"| flag
  class ticket client
  class pr service
  class staging,flag data
  class verify user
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

Follow your first change through the full release process and verify it in production with your lead.

## Common mistakes

- Assuming someone else will check your change after release
- Releasing without knowing how to roll back

## Check your understanding

1. What stages does your squad’s release go through?
2. How do you verify a change is working in production?

## Learn more from official sources

- [GitHub Actions documentation](https://docs.github.com/en/actions)

Next: the module lab, [First change to production](../exercises/exercise-engineering-baseline-in-the-squad.md). On the learning platform: <https://learn.unindlabs.com/paths/internship/lessons/release-workflow>
