---
contentType: lesson
lessonId: lesson-issue-tracking
pathId: path-1
moduleId: module-professional-engineering
title: Issue tracking
objectives:
  - Context and acceptance criteria in every issue
  - 'Labels, owners and milestones'
  - Linking pull requests to the issues they close
estimatedEffort: about 25 min
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lesson: Issue tracking

Module: [Professional engineering](../modules/module-professional-engineering.md)

_Where this fits: READMEs and design notes describe the project. Issues describe the work still to do, and connect it to the pull requests that deliver it._

Issues are how a team knows what to do, who is doing it and when it is done. Clear issues prevent wasted work.

## Key concepts

- Context and acceptance criteria in every issue
- Labels, owners and milestones
- Linking pull requests to the issues they close

## Diagram

**The life of an issue.** An issue moves from the backlog to done, and is closed automatically by the pull request that delivers it.

```mermaid
stateDiagram-v2
  [*] --> Backlog: created with acceptance criteria
  Backlog --> Ready: prioritised and assigned
  Ready --> InProgress: work starts on a branch
  InProgress --> InReview: pull request opened
  InReview --> Done: PR merged, issue closed
  Done --> [*]
```

## In the real world

_Real products are simplified here to show the idea._

### An actionable issue

Anyone could pick this up and know when it is done.

```markdown
Title: Show overdue tasks in red

As a student, I want overdue tasks highlighted so I notice them.

Acceptance criteria:
- [ ] Tasks past their due date show in red
- [ ] Completed tasks are never shown as overdue
- [ ] The colour is not the only signal (add an "Overdue" label)
```

**Try it yourself:**

1. Save it as a `.md` file in your repository, such as `README.md`.
2. Preview it in VS Code with Ctrl+Shift+V (Cmd+Shift+V on macOS), or view it on GitHub.

## Try it

Create five issues for your project, each with acceptance criteria, a label and an owner, and close one with a pull request.

## Common mistakes

- Issues with only a title
- Work happening outside the tracker

## Check your understanding

1. What makes an issue actionable?
2. How does a pull request close an issue?

## Learn more from official sources

- [GitHub Issues (GitHub Docs)](https://docs.github.com/en/issues)

## Explore further

**A good bug report**

| Part | Example |
| --- | --- |
| Title | “Search returns no results for names with spaces” |
| Steps to reproduce | 1. Open search 2. Type “Asha Rao” 3. Press Enter |
| Expected | One result |
| Actual | “No results” message |
| Environment | Chrome on Windows 11, version 1.4 |

**Words to search for:** issue, bug report, feature request, label, milestone, project board, triage, definition of done.

**Further reading:**

- [About Projects (GitHub Docs)](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)
- [Managing labels (GitHub Docs)](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels)
- [Configuring issue templates (GitHub Docs)](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/configuring-issue-templates-for-your-repository)

Next: the module lab, [Make your project professional](../exercises/exercise-professional-engineering.md). On the learning platform: <https://learn.unindlabs.com/paths/foundations/lessons/issue-tracking>
