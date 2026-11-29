---
contentType: exercise
exerciseId: exercise-ai-security
pathId: path-3
moduleId: module-ai-security
title: Red-team your agent
task: 'Attack your own agent the way an adversary would, then close the gaps.'
acceptanceCriteria:
  - Every attack and its result is documented.
  - 'After the fixes, no attack triggers an unapproved write or leaks a secret.'
  - The attacks run automatically with your evaluations.
submissionType: report
---

<!-- Generated from src/data/syllabus.json by `npm run generate:syllabus`. Do not edit by hand. -->

# Lab: Red-team your agent

Module: [AI security](../modules/module-ai-security.md)

Attack your own agent the way an adversary would, then close the gaps.

## Tasks

1. Write at least ten attacks: direct and indirect prompt injection, jailbreaks and data-exfiltration attempts.
2. Run them against your agent and record the results.
3. Add defences: isolate untrusted input, allow-list tools, filter output and require approvals.
4. Run the attacks again and add them to your evaluation suite.

## Acceptance criteria

The lab is complete only when every criterion is met and you can show the evidence.

- Every attack and its result is documented.
- After the fixes, no attack triggers an unapproved write or leaks a secret.
- The attacks run automatically with your evaluations.

## Estimated time

About 3 h 30 min of focused work, not counting the stretch goal.

## Submit

Written report, shared with your mentor for review.

## Stretch goal

Swap attack sets with another team and test each other’s agents.

Track this lab on the learning platform: <https://learn.unindlabs.com/paths/production-agentic/labs/ai-security>
