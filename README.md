# UNIND LMS Foundation

This repository contains a separate learning platform for the four UNIND academy paths.

## Learning paths

1. Foundations of Software Engineering & AI
2. Practical Software Engineering & AI
3. Production Engineering, System Design & Agentic AI
4. Internship in Product Lab

## Quick start

Prerequisites:

- Node.js 20+

Install and run:

```bash
npm install
npm run dev
```

Open <http://localhost:5173/>.

Build and preview:

```bash
npm run build
npm run preview
```

Run checks:

```bash
npm run validate:content
npm run lint
npm run test
```

## Architecture

- App shell: Vite and React (`src/main.tsx`, `src/App.tsx`)
- Components: reusable navigation and path cards (`src/components`)
- Syllabus: canonical detailed syllabus (`src/data/syllabus.json`), typed for the app in `src/data/curriculum.ts`; per-path index, syllabus, milestone, module and lab pages in `docs/paths/` are generated with `npm run generate:syllabus`
- Styles: Launchpad-inspired design system (`src/styles.css`)
- Brand assets: shared Launchpad icons (`public`, `assets/icons`)
- Source content: Doc-style curriculum and policy pages (`docs/paths`, `docs/resources`, `schemas`)
- Validation: frontmatter schemas and content checks (`tools/validate-content.mjs`, `schemas`)

## Dependency rationale

- React and React Router: learner navigation, path pages, lesson and lab routes.
- Vite: fast local development and static production builds.
- TypeScript: typed curriculum and component contracts.
- AJV: validate structured content metadata against JSON schemas.
- gray-matter: parse and validate frontmatter in curriculum markdown.

## Cloudflare Pages deployment

See [CLOUDFLARE.md](CLOUDFLARE.md) for GitHub integration and custom-domain setup.

- Preview through Cloudflare: `npm run preview:cloudflare`
- Direct deployment: `npm run deploy:cloudflare`
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

## Development guidance

- Repository-wide coding instructions: [AGENTS.md](AGENTS.md)
- Claude Code import: [CLAUDE.md](CLAUDE.md)
- GitHub Copilot instructions: [.github/copilot-instructions.md](.github/copilot-instructions.md)
