# Assessment Framework Across Paths

## Module labs

Every module ends with a lab. A lab is complete only when:

- every task is done and committed or written up
- every acceptance criterion is met, with evidence the learner can show
- the submission (code, notes, report, demo or presentation) is shared with the mentor

Mentors review lab submissions against the acceptance criteria and send work back when a criterion is not met.

## Lesson checkpoints

- the learner can explain the concept in their own words
- the learner can show a small, working example

## Milestone evaluations

- technical quality
- problem solving depth
- teamwork and communication quality

## Project rubrics

- correctness
- maintainability
- testing depth
- reliability
- documentation quality

## Final demonstration

- live walkthrough
- Q and A
- retrospective with improvement plan

## Path 2 capstone evidence

The Path 2 capstone is assessed against a mentor-approved minimum viable product, one primary user journey and explicit non-goals. Teams may reuse their earlier RAG work; the separate platform-track build is assessed independently.

Mentors should review evidence, not only a live demo:

- **Engineering and tests:** required CI checks cover the API, React component behaviour and at least one browser end-to-end success and failure journey; test data is isolated and repeatable.
- **Security:** tests distinguish unauthenticated from unauthorised access, protect another user's data, validate inputs, and exercise the AI feature's abstention, untrusted retrieved content and access filters. Repository and deployment evidence show no committed secrets and least-privilege access.
- **Operations:** a correlated request trace includes a relevant dependency; errors and latency can be inspected; one actionable alert is tested; logs exclude secrets and sensitive prompt/user content.
- **Release:** staging smoke checks gate production approval; the team demonstrates a post-release health check and provides a rollback plan.
- **Individual contribution:** each learner points to attributable issues, pull requests, tests or operational work and explains one technical trade-off.
