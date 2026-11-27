# Content Model

This LMS uses frontmatter-first content objects. Each markdown page can be validated against a strict schema.

## Content types

| Type | Required identity fields | Schema file |
|---|---|---|
| Path | `contentType`, `pathId`, `sequence` | `schemas/path.schema.json` |
| Milestone | `contentType`, `milestoneId`, `pathId` | `schemas/milestone.schema.json` |
| Module | `contentType`, `moduleId`, `pathId` | `schemas/module.schema.json` |
| Lesson | `contentType`, `lessonId`, `pathId`, `moduleId` | `schemas/lesson.schema.json` |
| Exercise | `contentType`, `exerciseId`, `pathId`, `moduleId` | `schemas/exercise.schema.json` |
| Project brief | `contentType`, `projectId`, `pathId` | `schemas/project-brief.schema.json` |
| Capstone | `contentType`, `capstoneId`, `pathId` | `schemas/capstone.schema.json` |
| Resource link | `contentType`, `resourceId`, `url`, `provider` | `schemas/resource-link.schema.json` |

## Shared modelling rules

- IDs use kebab-case and stable prefixes (for example `lesson-api-basics`).
- Content is milestone-based rather than fixed-duration.
- Learner-facing language uses British/Indian English.
- No fee, pricing, or currency references in learning content.
- External resources must include source attribution and direct URL.

## Validation workflow

Run:

```bash
npm run validate:content
```

Validation checks:

- schema conformance by `contentType`
- required metadata completeness
- lowercase file naming convention
