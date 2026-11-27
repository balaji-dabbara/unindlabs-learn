# UNIND LMS Foundation (Phase 1)

This repository contains a separate LMS foundation built with DocFX and MDX-ready extensions.

## Purpose

- Keep LMS delivery separate from the marketing website.
- Publish structured, searchable, mobile-friendly learning content.
- Align curriculum to four academy paths:
  1. Foundations of Software Engineering
  2. Practical Software Engineering & AI
  3. Production Engineering, System Design & Agentic AI
  4. Internship
- Reuse brand icon assets from the parent app at `D:/GitHub/launchpad/public`.

## Quick start

Prerequisites:

- .NET SDK 8+
- DocFX (`dotnet tool install -g docfx`)
- Node.js 20+

Install dependencies:

```bash
npm install
dotnet tool restore
```

Run locally:

```bash
npm run dev
```

Build site:

```bash
npm run build
```

Run checks:

```bash
npm run lint
npm run test
```

Output will be generated in `_site/`.

## Architecture split

- App shell: DocFX configuration and navigation (`docfx.json`, `docs/toc.yml`)
- Content: path, syllabus, lesson, and resource content (`docs/paths`, `docs/resources`)
- Components: MDX interactive blocks (`content/mdx`, `tools/mdx-components.mjs`, `assets/js/interactive-blocks.js`)
- Integrations: academy mapping and redirect notes (`docs/integration/academy-mapping.md`)

## Dependency rationale

- `@mdx-js/mdx`, `react`, `react-dom`: compile MDX lessons and render interactive blocks.
- `gray-matter`: parse frontmatter from markdown and MDX files.
- `ajv`, `ajv-formats`: validate content schemas in CI.
- `glob`: discover markdown and MDX files for generation and validation.
