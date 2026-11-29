# AGENTS.md

Instructions for AI coding agents. Humans should start with [README.md](README.md).

## Project overview

This repository is the separate LMS web app for UNIND Learning Platform. It is not the
marketing site and should not be merged into the Launchpad repository.

- React 19 + TypeScript single-page app built with Vite
- React Router controls learning catalogue, resources, path, lesson and lab routes
- Launchpad-inspired visual system using navy and orange brand colours
- The canonical detailed syllabus is `src/data/syllabus.json`; `src/data/curriculum.ts` types it for the app
- Reusable UI is in `src/components/`
- Shared visual styles are in `src/styles.css`
- Canonical authored curriculum and policy content remain in `docs/paths/`, `docs/resources/`, and `schemas/`; optional specialist-track outlines live in `src/data/specialisations.ts` and do not alter the four-path syllabus
- External resources include Microsoft Learn, OpenAI API documentation, and Claude Academy

## Setup and commands

- Node.js 20 or newer
- Install dependencies: `npm install`
- Start the LMS: `npm run dev`
- Local URL: http://localhost:5173/
- Build: `npm run build`
- Preview the production build: `npm run preview`
- Validate structured content: `npm run validate:content`
- Run lint/TypeScript checks: `npm run lint`
- Run tests/content checks: `npm run test`

## Architecture

- `src/main.tsx` creates the React application and BrowserRouter.
- `src/App.tsx` owns the route table. Pages are in `src/pages/` (home, path, lesson, lab, resources and optional specialisations).
- `src/lib/progress.ts` owns learner progress: each path is an ordered route of steps (each
  module's lessons, then its lab) stored in localStorage; `summarise` gives the next step to resume.
- `src/components/` contains the header (official Unind Labs logo from `public/brand/`, shared with
  unindlabs.com), progress bar, lesson route blocks and the diagram renderer.
- `src/data/syllabus.json` is the single source for paths, milestones, modules, topics (lessons),
  module labs, milestone projects, capstones, outcomes and the skills matrix. Launchpad keeps only
  path, milestone and module names; see `docs/integration/academy-mapping.md`.
- Every lesson has teaching content in `src/data/lessons/<path id>.json`, keyed by lesson id: an
  overview, at least 3 key concepts, a practice step, at least 2 common mistakes, at least 2
  check-your-understanding questions and official references as `[title, https URL]`. Summarise
  and link to official sources; never copy them. Check that every reference URL resolves.
- Lessons can have an architecture **diagram**: one file per lesson in
  `src/data/diagrams/<path id>/<lesson id>.mmd` (Mermaid) or `.svg` (for example an Excalidraw export
  with the scene embedded, plus an optional `<lesson id>.caption.txt`: first line title, then the
  caption). Mermaid files start with front matter (`title:`) and a `%% caption:` line. Style nodes
  with the shared classes in `_classes.mmd` (`user`, `client`, `service`, `data`, `queue`, `agent`,
  `external`) via `class <ids> <style>`. Mermaid is lazy-loaded only on lessons with a diagram, and the
  generated lesson docs embed the same source as a `mermaid` code block so it renders on GitHub.
  Preview edits at https://mermaid.live before committing.
- Every lesson and lab has a `minutes` estimate of focused effort (lessons 5 to 180, labs 15 to 600).
  Module, milestone and path totals are calculated from them; milestone projects are not estimated.
  These are effort estimates, not calendar promises. Edit the numbers directly when real batches
  show they are off.
- Lessons can have `examples`: real-world examples (title, text, optional `code` with a language
  such as `csharp`, `python`, `java`, `sql`, `html`, `javascript`, `bash`, `yaml`). Relate concepts to products learners
  know (Uber, Amazon, Swiggy, UPI apps) and to Azure, AWS and Google Cloud, but describe products in
  general terms and never claim how a company built its systems. Code must be correct; standalone C#
  snippets should compile as a top-level program.
- Lessons can have a `leadIn` (one or two sentences connecting them to the previous lesson) so the
  path reads as one story; modules can have an `intro`. Code examples carry `run` steps: the minimum
  commands to try them (console app, web app, worker, xUnit, SQLite, browser and so on).
- A path can have a `setup` guide (`/paths/<id>/setup`, Step 0): tools to install before the first
  milestone, each with why, steps for Windows and macOS, official links and a check command. Verify
  every link and package id before adding it.
- Lessons can have `explore` ("Explore further"): at least 5 `terms` to search for, at least 3
  further-reading `links` (never repeating the lesson's `references`) and an optional `table`
  (`caption`, `columns`, `rows`) comparing options, such as tech stacks or the same service on Azure,
  AWS and Google Cloud. Check every link resolves before adding it.
- Lessons can have `compare` ("Across languages"): the same concept in C#, Java, Python and
  JavaScript (one snippet each), the shared `output` and the `differences`. Every snippet must print
  exactly `output`; run the C#, Python and JavaScript versions to check, and keep Java in the classic
  `public class Main` form so it runs with `java Main.java` on Java 11 or later. Modules with
  `compareLanguages: true` require a comparison on every lesson (Path 1 programming fundamentals and
  working with data). The learner's chosen language tab is remembered across lessons.
- Paths can set `diagramsRequired`, `examplesRequired`, `moduleIntrosRequired`, `leadInsRequired`
  and `exploreRequired` to make those mandatory for every lesson or module (Path 1 sets all five).
- Every milestone project is a brief (`summary`, `title`, `problem`, `deliverables`, `evaluation`)
  and every path has a `capstoneBrief` (`title`, `scenario`, `phases`, `rubric`).
- Every module ends with a **lab** (`modules[].lab`): a title, a brief, at least 3 tasks, at least 3
  acceptance criteria, a submission type (`code`, `notes`, `report`, `demo`, `presentation`) and
  a stretch goal. `npm run validate:content` enforces this. Write tasks and criteria that a mentor
  can check against evidence, not vague goals.
- `src/data/curriculum.ts` builds typed paths from it: each topic becomes a lesson with a slug id,
  and each lab gets the id `lab-<module slug>`. Renaming a topic or module changes its id and resets
  stored progress. Learners can only mark a lab complete once its lessons are done and every task
  and criterion is ticked (`/paths/<id>/labs/<module id>`).
- `docs/paths/<path>/` is fully generated: `index.md`, `syllabus.md`, `milestones/`, `modules/`,
  `lessons/`, `exercises/` (one lab page per module), `projects/` and `capstone/`. Edit the
  JSON, then run `npm run generate:syllabus`; `npm run test` fails if any of it is out of date,
  or if a Mermaid diagram does not parse (`npm run check:diagrams`).
- `/academy/<launchpadId>` redirects to the matching `/paths/<id>` for links from Launchpad.
- `/specialisations` presents independent, optional Azure Architecture & Solutions and AI & Agent Security tracks. Their local progress is separate from the four canonical paths and saved per track in browser storage.
- `src/styles.css` contains the complete design system and responsive rules.
- `public/` contains Launchpad-shared favicon and app icon assets.
- `docs/` contains structured curriculum source pages and mapping/policy documents.
- `schemas/` contains JSON schemas for LMS content types.
- `tools/validate-content.mjs` validates Markdown frontmatter and filename conventions.

## Content conventions

- Learning paths, not generic courses, are the primary unit of learner navigation.
- The four path names and sequence must remain stable:
  1. Foundations of Software Engineering & AI
  2. Practical Software Engineering & AI
  3. Production Engineering, System Design & Agentic AI
  4. Internship in Product Lab (short title: Internship)
- Use British/Indian English in learner-facing copy.
- Prefer milestone-based pacing. Do not promise fixed weeks or months as completion guarantees.
- Do not add fees, prices, currency amounts, stipend amounts, or fee tables. Path 4 may say that
  limited paid internship placements exist for selected learners (matching Launchpad), but never
  state amounts, and the validator rejects the words "fee" and "stipend" in the syllabus.
- External material must be attributed and linked to its official source.
- Do not copy proprietary external content; summarise and link to the source.
- Keep paths, modules, lessons, labs (exercises), project briefs, and capstones structurally distinct.

## Code style

- Use strict TypeScript and functional React components.
- Preserve the existing import style and component organisation.
- Use plain CSS in `src/styles.css`; do not introduce Tailwind or CSS-in-JS without approval.
- Reuse navy `#142b5c`, orange `#f26a21`, and existing spacing/radius conventions.
- Keep the top navigation compact and quiet. Avoid default documentation-site chrome.
- Use accessible labels, keyboard focus states, semantic headings, and mobile layouts.
- Avoid adding dependencies for simple UI behaviour. Ask before introducing a package.

## Testing and verification

Before finishing a change:

1. Run `npm run validate:content`.
2. Run `npm run lint`.
3. Run `npm run test`.
4. Run `npm run build`.
5. Verify the changed route in the browser at http://localhost:5173/.

Update tests or validation rules with a content-model change. Add or update this file when project
structure or commands change.

## Git workflow

- Work on a feature branch for implementation work.
- Use short imperative commit messages.
- Do not commit generated `dist/`, `node_modules/`, or build metadata.
- Do not push unless the user explicitly asks.

## Planned extensions

- Authentication
- Persistent learner progress
- Graded quizzes
- Cohort management
- Certificates
- Learner analytics

Keep these features behind explicit future integrations. Phase 1 remains a content-first, local-state
learning shell.
