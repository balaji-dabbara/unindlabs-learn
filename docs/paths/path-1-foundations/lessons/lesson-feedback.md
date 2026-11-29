---
contentType: lesson
lessonId: lesson-feedback
pathId: path-1
moduleId: module-product-delivery
title: Feedback
objectives:
  - 'Ask open questions, such as ‘what was confusing?’'
  - 'Write down feedback exactly, without arguing'
  - Turn each point into an issue
estimatedEffort: about 15 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Feedback

Module: [Product delivery](../modules/module-product-delivery.md)

_Where this fits: A demo shows your work; feedback tells you how to make it better. This lesson is about collecting it well._

Feedback from users and mentors tells you what to improve. Collecting it well, and not defending against it, is a professional skill.

## Key concepts

- Ask open questions, such as ‘what was confusing?’
- Write down feedback exactly, without arguing
- Turn each point into an issue

## Diagram

**From feedback to issues.** Listen, write feedback down exactly, then turn each point into an issue you can prioritise.

```mermaid
flowchart LR
  demo(["Demo"])
  ask["Ask open questions"]
  note["Write it down,<br/>no arguing"]
  issues[["GitHub issues"]]
  prioritise["Prioritise"]
  demo --> ask --> note --> issues --> prioritise
  class demo user
  class ask,note client
  class issues queue
  class prioritise service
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

### Beta programmes

Apps such as WhatsApp release beta versions to volunteers to collect feedback and crash reports before features reach everyone.

## Try it

After a rehearsal demo, collect feedback from another team and turn every point into a GitHub issue.

## Common mistakes

- Defending the work instead of listening
- Collecting feedback and never acting on it

## Check your understanding

1. What makes a good feedback question?
2. What should you do with feedback after a demo?

## Learn more from official sources

- [GitHub Issues (GitHub Docs)](https://docs.github.com/en/issues)

## Explore further

**Ways to collect feedback**

| Method | Gives you | Effort |
| --- | --- | --- |
| Watch someone use it | Where people get stuck | Low, very valuable |
| Short survey | Opinions from many people | Low |
| Analytics | What people actually do | Medium |
| Retrospective | What the team should change | Low |

**Words to search for:** user feedback, usability testing, survey, NPS, feature request triage, retrospective, feedback loop.

**Further reading:**

- [Usability testing 101 (Nielsen Norman Group)](https://www.nngroup.com/articles/usability-testing-101/)
- [Why you only need to test with 5 users (Nielsen Norman Group)](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)
- [Retrospectives (Atlassian Team Playbook)](https://www.atlassian.com/team-playbook/plays/retrospective)

Next: the module lab, [Rehearse, gather feedback, improve](../exercises/exercise-product-delivery.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/feedback>
