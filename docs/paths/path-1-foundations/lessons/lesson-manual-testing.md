---
contentType: lesson
lessonId: lesson-manual-testing
pathId: path-1
moduleId: module-testing-fundamentals
title: Manual testing
objectives:
  - Following test cases step by step
  - Recording actual results and evidence
  - Reporting bugs with steps to reproduce
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Manual testing

Module: [Testing fundamentals](../modules/module-testing-fundamentals.md)

_Where this fits: Test cases describe what to check. Manual testing is running them by hand and recording what really happens._

Manual testing is a person following test cases and recording what really happens. It is quick to start and finds problems automated tests miss.

## Key concepts

- Following test cases step by step
- Recording actual results and evidence
- Reporting bugs with steps to reproduce

## Diagram

**Running a manual test.** Follow each test case step by step, record what actually happened and report any failure with steps to reproduce.

```mermaid
flowchart LR
  cases["Written test cases"]
  run["Follow the steps"]
  compare{"Actual = expected?"}
  pass[("Record pass<br/>with evidence")]
  bug["Report a bug<br/>with steps to reproduce"]
  cases --> run --> compare
  compare -->|"yes"| pass
  compare -->|"no"| bug
  class cases client
  class run service
  class pass data
  class bug external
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

### A useful bug report

Steps to reproduce let anyone see the bug for themselves.

```markdown
Title: Deleting a task returns 500

Steps:
1. POST /api/tasks with title "Test"
2. DELETE /api/tasks/{id} twice

Expected: second delete returns 404
Actual: second delete returns 500
```

**Try it yourself:**

1. Save it as a `.md` file in your repository, such as `README.md`.
2. Preview it in VS Code with Ctrl+Shift+V (Cmd+Shift+V on macOS), or view it on GitHub.

## Try it

Run your six test cases against the API and record pass or fail, with a screenshot or response for each.

## Common mistakes

- Testing from memory instead of from written cases
- Bug reports with no steps to reproduce

## Check your understanding

1. What makes a bug report useful?
2. When is manual testing the right choice?

## Learn more from official sources

- [Use .http files (Microsoft Learn)](https://learn.microsoft.com/en-us/aspnet/core/test/http-files)

## Explore further

**Kinds of manual testing**

| Kind | When | Goal |
| --- | --- | --- |
| Smoke test | After every deploy | Does the app start and do the main thing? |
| Scripted | Before a release | Follow written steps and record results |
| Exploratory | Any time | Find what nobody wrote a test for |
| Acceptance | At a demo | Does it meet what the user asked for? |

**Words to search for:** exploratory testing, test charter, smoke test, regression test, acceptance testing, bug bash, test session notes.

**Further reading:**

- [Exploratory testing (Wikipedia)](https://en.wikipedia.org/wiki/Exploratory_testing)
- [Smoke testing (Wikipedia)](https://en.wikipedia.org/wiki/Smoke_testing_(software))
- [Acceptance testing (Wikipedia)](https://en.wikipedia.org/wiki/Acceptance_testing)

Next: the module lab, [Test the task tracker](../exercises/exercise-testing-fundamentals.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/manual-testing>
