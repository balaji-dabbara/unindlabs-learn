# TODO Extension Points

The following extension points are intentionally deferred beyond Phase 1.

## Content migration from Launchpad

- [ ] Migrate the project brief catalogue (Launchpad `src/content/projects.ts`) into `docs/paths/<path>/projects/`.
- [x] Replace the starter milestone, module, lesson and exercise pages with pages generated from the canonical syllabus, including a lab for every module.
- [x] Replace the starter project briefs and capstone blueprints with generated briefs for every milestone project and capstone.
- [x] Write teaching content for every lesson: overview, key concepts, practice, common mistakes, check questions and verified official references.
- [x] Add architecture diagrams (Mermaid, or Excalidraw SVG exports) to the lessons where structure matters most: 22 so far.
- [ ] Review and extend lesson diagrams one lesson at a time.
- [x] Check Mermaid diagram syntax in `npm run test` (`tools/check-diagrams.mjs`).
- [ ] Add worked code examples and short videos to lessons, starting with Path 1.
- [ ] Check lesson reference links automatically on a schedule, since external pages move.

## Identity and access

- [ ] Add learner and mentor authentication.
- [ ] Add role-based access control for authoring versus learner views.

## Progress and assessment

- [ ] Persist progress checklist state to backend storage.
- [ ] Add graded quizzes with attempt tracking and scoring rules.
- [ ] Add rubric-driven milestone and capstone assessment workflows.
- [ ] Let mentors review lab submissions and sign off acceptance criteria (labs are self-checked today).

## Cohorts and certifications

- [ ] Add cohort creation and learner grouping features.
- [ ] Add mentor assignment and cohort-level tracking dashboards.
- [ ] Add completion certificates with verification identifiers.

## Analytics and operations

- [ ] Add learning analytics for path progression, lesson completion, and drop-off trends.
- [ ] Add content quality signals (quiz accuracy, reattempt patterns, common blockers).
- [ ] Add privacy-safe event telemetry and observability dashboards.
