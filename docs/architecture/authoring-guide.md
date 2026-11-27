# Authoring Guide

## Writing conventions

- Use clear British/Indian English.
- Keep timing flexible using milestone language (for example, "complete when ready").
- Prefer action-oriented outcomes and acceptance criteria.
- Ensure accessibility: meaningful headings, short paragraphs, descriptive links.

## Frontmatter conventions

- Every structured page includes `contentType`.
- IDs remain stable after first publication.
- Use arrays for outcomes, criteria, and references.
- Keep metadata factual and implementation-ready.

## Example lesson frontmatter

```yaml
---
contentType: lesson
lessonId: lesson-ci-cd-basics
pathId: path-3
moduleId: module-release-engineering
title: CI/CD Basics for Production Teams
objectives:
	- Explain build, test, and deploy stages
	- Design a safe deployment checklist
estimatedEffort: milestone-based
prerequisites:
	- lesson-version-control-team-workflows
---
```

## Validation and review

Before opening a pull request:

1. Run `npm run validate:content`.
2. Run `npm run build`.
3. Check links and heading hierarchy.
4. Confirm no pricing or copyrighted copied material exists.
